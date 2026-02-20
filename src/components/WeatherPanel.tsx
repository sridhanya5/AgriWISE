import { useState, useEffect, useCallback, useRef } from 'react';
import {
    WeatherData,
    fetchWeatherForCurrentLocation,
    fetchWeatherByCity,
    weatherToAgriculturalData,
    getWeatherEmoji,
    getPlantHealthLabel,
} from '@/lib/weatherService';
import { AgriculturalData } from '@/lib/decisionEngine';
import { IndiaLocation, searchLocations } from '@/lib/indiaLocations';
import {
    MapPin, Thermometer, Droplets, Wind, CloudRain, Sun,
    RefreshCw, Search, Wifi, AlertTriangle, Heart, Eye, Gauge,
    Sprout, Clock, ChevronRight, Building2, Star,
} from 'lucide-react';

interface WeatherPanelProps {
    onDataFetched: (data: AgriculturalData, locationName?: string) => void;
}

function StatTile({ icon, label, value, sub, color }: {
    icon: React.ReactNode; label: string; value: string; sub?: string; color: string;
}) {
    return (
        <div className="bg-background/40 border border-border/40 rounded-xl p-3 flex items-center gap-3">
            <div className={`p-2 rounded-lg ${color}`}>{icon}</div>
            <div className="min-w-0">
                <p className="text-[10px] text-muted-foreground uppercase tracking-wide">{label}</p>
                <p className="text-sm font-bold text-foreground">{value}</p>
                {sub && <p className="text-[10px] text-muted-foreground">{sub}</p>}
            </div>
        </div>
    );
}

function HealthBar({ score }: { score: number }) {
    const { label, color, bg } = getPlantHealthLabel(score);
    const barColor = score >= 80 ? 'bg-green-500' : score >= 60 ? 'bg-blue-500' : score >= 40 ? 'bg-yellow-500' : 'bg-red-500';
    return (
        <div className={`rounded-xl border p-3 ${bg}`}>
            <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-1.5">
                    <Heart className="w-4 h-4" />
                    <span className="text-sm font-semibold">Plant Health</span>
                </div>
                <span className={`text-xl font-bold ${color}`}>{score}%</span>
            </div>
            <div className="h-2 rounded-full bg-black/20 overflow-hidden">
                <div
                    className={`h-full rounded-full transition-all duration-1000 ${barColor}`}
                    style={{ width: `${score}%` }}
                />
            </div>
            <p className={`text-xs mt-1 font-medium ${color}`}>{label} conditions for crops</p>
        </div>
    );
}

const TYPE_LABELS: Record<IndiaLocation['type'], string> = {
    'state-capital': '🏛 Capital',
    'major-city': '🏙 Major City',
    'district': '📍 District',
};

function highlightMatch(text: string, query: string): React.ReactNode {
    if (!query.trim()) return text;
    const idx = text.toLowerCase().indexOf(query.toLowerCase());
    if (idx === -1) return text;
    return (
        <>
            {text.slice(0, idx)}
            <span className="text-primary font-semibold">{text.slice(idx, idx + query.length)}</span>
            {text.slice(idx + query.length)}
        </>
    );
}

export function WeatherPanel({ onDataFetched }: WeatherPanelProps) {
    const [weather, setWeather] = useState<WeatherData | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [query, setQuery] = useState('');
    const [suggestions, setSuggestions] = useState<IndiaLocation[]>([]);
    const [showDropdown, setShowDropdown] = useState(false);
    const [activeIdx, setActiveIdx] = useState(-1);
    const [selectedLocation, setSelectedLocation] = useState<IndiaLocation | null>(null);
    const [lastFetched, setLastFetched] = useState<Date | null>(null);
    const [mode, setMode] = useState<'geo' | 'city'>('geo');
    const inputRef = useRef<HTMLInputElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const applyWeather = useCallback((data: WeatherData) => {
        setWeather(data);
        setLastFetched(new Date());
        onDataFetched(weatherToAgriculturalData(data), `${data.city}, ${data.country}`);
    }, [onDataFetched]);

    const fetchGeo = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await fetchWeatherForCurrentLocation();
            applyWeather(data);
            setMode('geo');
        } catch (e: any) {
            setError(e.message ?? 'Failed to fetch weather data.');
        } finally {
            setLoading(false);
        }
    }, [applyWeather]);

    const fetchCity = useCallback(async (cityName: string) => {
        if (!cityName.trim()) return;
        setLoading(true);
        setError(null);
        setShowDropdown(false);
        try {
            const data = await fetchWeatherByCity(cityName.trim());
            applyWeather(data);
            setMode('city');
        } catch (e: any) {
            setError(e.message ?? 'Location not found. Try a nearby major city.');
        } finally {
            setLoading(false);
        }
    }, [applyWeather]);

    // Update suggestions when query changes
    useEffect(() => {
        const results = searchLocations(query);
        setSuggestions(results);
        setShowDropdown(results.length > 0 && query.trim().length > 0);
        setActiveIdx(-1);
    }, [query]);

    // Close dropdown on outside click
    useEffect(() => {
        function handleClick(e: MouseEvent) {
            if (
                dropdownRef.current && !dropdownRef.current.contains(e.target as Node) &&
                inputRef.current && !inputRef.current.contains(e.target as Node)
            ) {
                setShowDropdown(false);
            }
        }
        document.addEventListener('mousedown', handleClick);
        return () => document.removeEventListener('mousedown', handleClick);
    }, []);

    const handleSelect = (loc: IndiaLocation) => {
        setSelectedLocation(loc);
        setQuery(loc.display);
        setShowDropdown(false);
        fetchCity(loc.name);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (!showDropdown) return;
        if (e.key === 'ArrowDown') { e.preventDefault(); setActiveIdx(i => Math.min(i + 1, suggestions.length - 1)); }
        if (e.key === 'ArrowUp') { e.preventDefault(); setActiveIdx(i => Math.max(i - 1, -1)); }
        if (e.key === 'Enter') { e.preventDefault(); if (activeIdx >= 0) handleSelect(suggestions[activeIdx]); else if (query.trim()) fetchCity(query.trim()); }
        if (e.key === 'Escape') { setShowDropdown(false); }
    };

    // Auto-fetch on mount using geolocation
    useEffect(() => {
        fetchGeo();
    }, []);

    // Auto-refresh every 10 minutes
    useEffect(() => {
        const id = setInterval(() => {
            if (mode === 'geo') fetchGeo();
            else if (selectedLocation) fetchCity(selectedLocation.name);
        }, 10 * 60 * 1000);
        return () => clearInterval(id);
    }, [mode, fetchGeo, fetchCity, selectedLocation]);

    return (
        <div className="glass-card border-l-4 border-l-sky-500/60 relative overflow-hidden flex flex-col">
            {/* Background watermark */}
            <div className="absolute top-0 right-0 p-4 opacity-[0.04] pointer-events-none">
                <img
                    src={weather ? weather.iconUrl : ''}
                    alt=""
                    className="w-28 h-28"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                />
            </div>

            {/* ── Fixed top section (never scrolls) ── */}
            <div className="p-5 pb-0 shrink-0">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <div className="p-2 rounded-lg bg-sky-500/15 text-sky-400">
                            <Wifi className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="font-semibold">Live Weather Data</h3>
                            <p className="text-xs text-muted-foreground">
                                {lastFetched ? `Updated ${lastFetched.toLocaleTimeString()}` : 'OpenWeatherMap API'}
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={() => mode === 'geo' ? fetchGeo() : fetchCity(selectedLocation?.name || query)}
                        disabled={loading}
                        className="p-2 rounded-lg border border-border/50 hover:bg-muted/50 transition-all disabled:opacity-40"
                        title="Refresh"
                    >
                        <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-primary' : 'text-muted-foreground'}`} />
                    </button>
                </div>

                {/* India Location Search */}
                <div className="relative mb-4">
                    <div className="flex gap-2">
                        {/* Search Input */}
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" />
                            <input
                                ref={inputRef}
                                type="text"
                                value={query}
                                onChange={e => { setQuery(e.target.value); setSelectedLocation(null); }}
                                onKeyDown={handleKeyDown}
                                onFocus={() => suggestions.length > 0 && setShowDropdown(true)}
                                placeholder="Search state, district or city…"
                                className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-border/50 bg-background/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
                            />
                        </div>
                        {/* GPS button */}
                        <button
                            onClick={fetchGeo}
                            disabled={loading}
                            title="Use my GPS location"
                            className="px-3 py-2 rounded-lg border border-border/50 hover:bg-muted/50 transition-all disabled:opacity-40 shrink-0"
                        >
                            <MapPin className="w-4 h-4 text-sky-400" />
                        </button>
                    </div>

                    {/* Autocomplete Dropdown */}
                    {showDropdown && (
                        <div
                            ref={dropdownRef}
                            className="absolute z-50 top-full left-0 right-0 mt-1 rounded-xl border border-border/60 bg-card shadow-xl overflow-hidden"
                        >
                            {suggestions.map((loc, i) => (
                                <button
                                    key={`${loc.name}-${loc.state}-${i}`}
                                    onMouseDown={() => handleSelect(loc)}
                                    className={`w-full text-left px-3 py-2.5 flex items-center gap-3 transition-colors
                                        ${i === activeIdx ? 'bg-primary/10' : 'hover:bg-muted/50'}
                                        ${i !== suggestions.length - 1 ? 'border-b border-border/30' : ''}`}
                                >
                                    {/* Icon */}
                                    <div className="shrink-0 w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center text-xs">
                                        {loc.type === 'state-capital' ? '🏛' : loc.type === 'major-city' ? '🏙' : '📍'}
                                    </div>
                                    {/* Text */}
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium truncate">
                                            {highlightMatch(loc.display, query)}
                                        </p>
                                        <p className="text-[10px] text-muted-foreground flex items-center gap-1">
                                            <span>{highlightMatch(loc.state, query)}</span>
                                            <span className="text-border">·</span>
                                            <span>{TYPE_LABELS[loc.type]}</span>
                                        </p>
                                    </div>
                                    <ChevronRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                                </button>
                            ))}
                        </div>
                    )}

                    {/* Selected location badge */}
                    {selectedLocation && !showDropdown && (
                        <div className="mt-2 flex items-center gap-1.5 text-[11px]">
                            <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-medium">
                                📍 {selectedLocation.display}, {selectedLocation.state}
                            </span>
                            <span className="text-muted-foreground">{TYPE_LABELS[selectedLocation.type]}</span>
                        </div>
                    )}
                </div>
            </div> {/* end fixed top section */}

            {/* ── Scrollable body ── */}
            <div
                className="weather-scroll overflow-y-auto px-5 pb-5 pt-3 flex-1 relative"
                style={{
                    maxHeight: '520px',
                    scrollbarWidth: 'thin',
                }}
            >

                {/* Error State */}
                {error && (
                    <div className="flex items-start gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/20 mb-4 text-sm text-red-400">
                        <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                        <div>
                            <p className="font-medium">Weather fetch failed</p>
                            <p className="text-xs mt-0.5 text-red-400/80">{error}</p>
                            <p className="text-xs mt-1 text-red-400/60">
                                If the API key is newly created, it may take up to 2 hours to activate. The dashboard still works with manual inputs.
                            </p>
                        </div>
                    </div>
                )}

                {/* Loading Skeleton */}
                {loading && !weather && (
                    <div className="space-y-3 animate-pulse">
                        <div className="h-20 bg-muted/30 rounded-xl" />
                        <div className="grid grid-cols-2 gap-3">
                            {[...Array(6)].map((_, i) => <div key={i} className="h-16 bg-muted/20 rounded-xl" />)}
                        </div>
                    </div>
                )}

                {/* Weather Data */}
                {weather && (
                    <div className="space-y-4 animate-fade-in-up">
                        {/* Location + Condition Banner */}
                        <div className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-sky-500/10 to-blue-500/5 border border-sky-500/20">
                            <div>
                                <div className="flex items-center gap-1.5 text-sm font-semibold">
                                    <MapPin className="w-3.5 h-3.5 text-sky-400" />
                                    {weather.city}, {weather.country}
                                </div>
                                <div className="flex items-center gap-2 mt-0.5">
                                    <span className="text-2xl">{getWeatherEmoji(weather.weatherMain)}</span>
                                    <span className="text-xs text-muted-foreground capitalize">{weather.weatherDesc}</span>
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="text-3xl font-bold text-sky-300">{weather.temperature}°C</div>
                                <div className="text-xs text-muted-foreground">Feels like {weather.feelsLike}°C</div>
                            </div>
                        </div>

                        {/* Plant Health Score */}
                        <HealthBar score={weather.plantHealthScore} />

                        {/* Sensor Grid */}
                        <div className="grid grid-cols-2 gap-2.5">
                            <StatTile
                                icon={<Droplets className="w-4 h-4 text-blue-400" />}
                                label="Soil Moisture"
                                value={`${weather.soilMoisture}%`}
                                sub="Estimated from rain + humidity"
                                color="bg-blue-500/15"
                            />
                            <StatTile
                                icon={<Thermometer className="w-4 h-4 text-orange-400" />}
                                label="Temperature"
                                value={`${weather.temperature}°C`}
                                sub={`${weather.feelsLike}°C feels like`}
                                color="bg-orange-500/15"
                            />
                            <StatTile
                                icon={<Wind className="w-4 h-4 text-purple-400" />}
                                label="Humidity"
                                value={`${weather.humidity}%`}
                                sub="Relative humidity"
                                color="bg-purple-500/15"
                            />
                            <StatTile
                                icon={<CloudRain className="w-4 h-4 text-cyan-400" />}
                                label="Rainfall"
                                value={`${weather.rainfall1h} mm`}
                                sub="Last 1 hour"
                                color="bg-cyan-500/15"
                            />
                            <StatTile
                                icon={<Sun className="w-4 h-4 text-yellow-400" />}
                                label="Sunlight"
                                value={`${weather.sunlightHours} h`}
                                sub={`${weather.cloudCover}% cloud cover`}
                                color="bg-yellow-500/15"
                            />
                            <StatTile
                                icon={<Sprout className="w-4 h-4 text-green-400" />}
                                label="Wind"
                                value={`${weather.windSpeed} m/s`}
                                sub={`${(weather.windSpeed * 3.6).toFixed(1)} km/h`}
                                color="bg-green-500/15"
                            />
                            <StatTile
                                icon={<Gauge className="w-4 h-4 text-indigo-400" />}
                                label="Pressure"
                                value={`${weather.pressure} hPa`}
                                sub="Barometric"
                                color="bg-indigo-500/15"
                            />
                            <StatTile
                                icon={<Eye className="w-4 h-4 text-teal-400" />}
                                label="Visibility"
                                value={`${(weather.visibility / 1000).toFixed(1)} km`}
                                sub="Atmospheric"
                                color="bg-teal-500/15"
                            />
                        </div>

                        {/* Sunrise / Sunset */}
                        <div className="flex justify-between text-xs text-muted-foreground px-1">
                            <span className="flex items-center gap-1">
                                🌅 Sunrise: {weather.sunrise.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                            <span className="flex items-center gap-1">
                                🌇 Sunset: {weather.sunset.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                        </div>

                        {/* Auto-applied notice */}
                        <p className="text-[10px] text-muted-foreground text-center flex items-center justify-center gap-1">
                            <Clock className="w-3 h-3" />
                            Live data applied to dashboard · Auto-refreshes every 10 min
                        </p>
                    </div>
                )}

            </div> {/* end scrollable body */}

            {/* Scroll-hint gradient at bottom */}
            {weather && (
                <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-10 rounded-b-xl bg-gradient-to-t from-card/80 to-transparent" />
            )}
        </div>
    );
}
