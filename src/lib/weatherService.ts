import { AgriculturalData } from './decisionEngine';

export const OWM_API_KEY = 'a48327b76821b9bfbff7c8ca6116b3cf';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// ─────────────────────────────────────────────
//  Raw OWM API Response Types
// ─────────────────────────────────────────────
export interface OWMWeatherResponse {
    name: string;
    sys: { country: string; sunrise: number; sunset: number };
    coord: { lat: number; lon: number };
    main: {
        temp: number;
        feels_like: number;
        temp_min: number;
        temp_max: number;
        humidity: number;
        pressure: number;
    };
    weather: { id: number; main: string; description: string; icon: string }[];
    wind: { speed: number; deg: number; gust?: number };
    clouds: { all: number };
    rain?: { '1h'?: number; '3h'?: number };
    snow?: { '1h'?: number; '3h'?: number };
    visibility: number;
    dt: number;
}

// ─────────────────────────────────────────────
//  Processed Weather Data
// ─────────────────────────────────────────────
export interface WeatherData {
    // Location
    city: string;
    country: string;
    lat: number;
    lon: number;

    // Raw weather
    temperature: number;         // °C
    feelsLike: number;           // °C
    humidity: number;            // %
    rainfall1h: number;          // mm/h
    rainfall3h: number;          // mm/3h
    windSpeed: number;           // m/s
    cloudCover: number;          // %
    pressure: number;            // hPa
    visibility: number;          // metres
    weatherMain: string;         // "Rain", "Clear", "Clouds", etc.
    weatherDesc: string;         // "light rain" etc.
    weatherIcon: string;         // "10d" → icon URL
    iconUrl: string;

    // Derived for agriculture
    soilMoisture: number;        // % estimated
    sunlightHours: number;       // hours estimated from sunrise/sunset + clouds
    plantHealthScore: number;    // 0–100

    // Meta
    sunrise: Date;
    sunset: Date;
    fetchedAt: Date;
}

// ─────────────────────────────────────────────
//  Derivation Helpers
// ─────────────────────────────────────────────

/**
 * Estimate soil moisture from humidity + recent rainfall.
 * Formula is a simplified agro-hydrological model:
 *  - Base from humidity (30–80% → 20–60%)
 *  - Each mm/h rain adds ~4% moisture, capped at 95%
 */
function deriveSoilMoisture(humidity: number, rainfall1h: number, rainfall3h: number): number {
    const humidityBase = 20 + (humidity / 100) * 40; // 20–60%
    const rainEffect = Math.min(35, (rainfall1h * 4) + (rainfall3h * 1.5));
    return Math.min(95, Math.max(5, Math.round(humidityBase + rainEffect)));
}

/**
 * Estimate sunlight hours:
 *  - Full potential = (sunset - sunrise) in hours
 *  - Reduced by cloud cover (100% clouds → ~30% reduction)
 */
function deriveSunlightHours(sunrise: number, sunset: number, cloudCover: number): number {
    const daylightHours = (sunset - sunrise) / 3600;
    const cloudFactor = 1 - (cloudCover / 100) * 0.7;
    return Math.max(0, parseFloat((daylightHours * cloudFactor).toFixed(1)));
}

/**
 * Calculate a plant health score (0–100):
 * Based on how well current conditions support generic crop growth.
 */
function derivePlantHealthScore(
    temp: number,
    humidity: number,
    soilMoisture: number,
    rainfall: number,
    sunlight: number,
    weatherMain: string
): number {
    // Individual factor scores
    const tempScore = temp >= 18 && temp <= 32 ? 100 : Math.max(0, 100 - Math.abs(temp - 25) * 5);
    const humidityScore = humidity >= 40 && humidity <= 75 ? 100 : Math.max(0, 100 - Math.abs(humidity - 57.5) * 2);
    const moistScore = soilMoisture >= 35 && soilMoisture <= 65 ? 100 : Math.max(0, 100 - Math.abs(soilMoisture - 50) * 2);
    const rainScore = rainfall <= 15 ? 100 : Math.max(0, 100 - (rainfall - 15) * 5);
    const sunScore = sunlight >= 5 && sunlight <= 10 ? 100 : Math.max(0, 100 - Math.abs(sunlight - 7.5) * 8);

    // Weather condition bonus/penalty
    const weatherBonus: Record<string, number> = {
        Clear: 10, Clouds: 0, Rain: -5, Drizzle: 0,
        Thunderstorm: -20, Snow: -25, Mist: -5, Haze: -5, Fog: -10,
    };
    const bonus = weatherBonus[weatherMain] ?? 0;

    const raw = (tempScore * 0.25 + humidityScore * 0.20 + moistScore * 0.25 + rainScore * 0.15 + sunScore * 0.15) + bonus;
    return Math.min(100, Math.max(0, Math.round(raw)));
}

// ─────────────────────────────────────────────
//  Main Processing Function
// ─────────────────────────────────────────────
function processOWMResponse(raw: OWMWeatherResponse): WeatherData {
    const rainfall1h = raw.rain?.['1h'] ?? 0;
    const rainfall3h = raw.rain?.['3h'] ?? 0;
    const soilMoisture = deriveSoilMoisture(raw.main.humidity, rainfall1h, rainfall3h);
    const sunlightHours = deriveSunlightHours(raw.sys.sunrise, raw.sys.sunset, raw.clouds.all);
    const plantHealthScore = derivePlantHealthScore(
        raw.main.temp, raw.main.humidity, soilMoisture,
        rainfall1h, sunlightHours, raw.weather[0]?.main ?? 'Clear'
    );

    return {
        city: raw.name,
        country: raw.sys.country,
        lat: raw.coord.lat,
        lon: raw.coord.lon,
        temperature: Math.round(raw.main.temp * 10) / 10,
        feelsLike: Math.round(raw.main.feels_like * 10) / 10,
        humidity: raw.main.humidity,
        rainfall1h,
        rainfall3h,
        windSpeed: Math.round(raw.wind.speed * 10) / 10,
        cloudCover: raw.clouds.all,
        pressure: raw.main.pressure,
        visibility: raw.visibility,
        weatherMain: raw.weather[0]?.main ?? 'Clear',
        weatherDesc: raw.weather[0]?.description ?? '',
        weatherIcon: raw.weather[0]?.icon ?? '01d',
        iconUrl: `https://openweathermap.org/img/wn/${raw.weather[0]?.icon ?? '01d'}@2x.png`,
        soilMoisture,
        sunlightHours,
        plantHealthScore,
        sunrise: new Date(raw.sys.sunrise * 1000),
        sunset: new Date(raw.sys.sunset * 1000),
        fetchedAt: new Date(),
    };
}

// ─────────────────────────────────────────────
//  Public API Functions
// ─────────────────────────────────────────────

/** Fetch weather by geographic coordinates */
export async function fetchWeatherByCoords(lat: number, lon: number): Promise<WeatherData> {
    const url = `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${OWM_API_KEY}&units=metric`;
    const res = await fetch(url);
    if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(`OpenWeatherMap error ${res.status}: ${(err as any).message ?? res.statusText}`);
    }
    const data: OWMWeatherResponse = await res.json();
    return processOWMResponse(data);
}

/** Fetch weather by city name */
export async function fetchWeatherByCity(city: string): Promise<WeatherData> {
    const url = `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${OWM_API_KEY}&units=metric`;
    const res = await fetch(url);
    if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(`OpenWeatherMap error ${res.status}: ${(err as any).message ?? res.statusText}`);
    }
    const data: OWMWeatherResponse = await res.json();
    return processOWMResponse(data);
}

/** Get user's current position via browser Geolocation API */
export function getCurrentPosition(): Promise<GeolocationCoordinates> {
    return new Promise((resolve, reject) => {
        if (!navigator.geolocation) {
            reject(new Error('Geolocation is not supported by your browser.'));
            return;
        }
        navigator.geolocation.getCurrentPosition(
            (pos) => resolve(pos.coords),
            (err) => reject(new Error(`Geolocation error: ${err.message}`)),
            { timeout: 10000, enableHighAccuracy: false }
        );
    });
}

/** Fetch weather for the user's current location */
export async function fetchWeatherForCurrentLocation(): Promise<WeatherData> {
    const coords = await getCurrentPosition();
    return fetchWeatherByCoords(coords.latitude, coords.longitude);
}

/** Convert WeatherData → AgriculturalData (for the decision engine & ML model) */
export function weatherToAgriculturalData(weather: WeatherData): AgriculturalData {
    return {
        soilMoisture: weather.soilMoisture,
        temperature: weather.temperature,
        humidity: weather.humidity,
        rainfall: weather.rainfall1h,
        sunlight: weather.sunlightHours,
    };
}

/** Friendly label for weather condition */
export function getWeatherEmoji(weatherMain: string): string {
    const map: Record<string, string> = {
        Clear: '☀️', Clouds: '☁️', Rain: '🌧️', Drizzle: '🌦️',
        Thunderstorm: '⛈️', Snow: '❄️', Mist: '🌫️', Haze: '🌫️',
        Fog: '🌫️', Dust: '🌪️', Sand: '🌪️', Ash: '🌋',
        Squall: '💨', Tornado: '🌪️',
    };
    return map[weatherMain] ?? '🌤️';
}

/** Health label and color from score */
export function getPlantHealthLabel(score: number): { label: string; color: string; bg: string } {
    if (score >= 80) return { label: 'Excellent', color: 'text-green-400', bg: 'bg-green-500/15 border-green-500/30' };
    if (score >= 60) return { label: 'Good', color: 'text-blue-400', bg: 'bg-blue-500/15 border-blue-500/30' };
    if (score >= 40) return { label: 'Fair', color: 'text-yellow-400', bg: 'bg-yellow-500/15 border-yellow-500/30' };
    return { label: 'Poor', color: 'text-red-400', bg: 'bg-red-500/15 border-red-500/30' };
}
