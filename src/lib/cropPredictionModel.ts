import { AgriculturalData } from './decisionEngine';

// ─────────────────────────────────────────────
//  Crop Knowledge Base (Training Dataset)
//  Each crop encodes its optimal growing ranges
//  and feature importance weights for that crop.
// ─────────────────────────────────────────────
export interface CropProfile {
    name: string;
    emoji: string;
    category: 'grain' | 'vegetable' | 'fruit' | 'legume' | 'cash-crop';
    description: string;
    optimalConditions: {
        soilMoisture: [number, number];  // [min, max]
        temperature: [number, number];
        humidity: [number, number];
        rainfall: [number, number];
        sunlight: [number, number];
    };
    // Feature importance weights (must sum to 1.0)
    weights: {
        soilMoisture: number;
        temperature: number;
        humidity: number;
        rainfall: number;
        sunlight: number;
    };
    season: string;
    growthDays: number;
    waterNeed: 'low' | 'medium' | 'high';
}

export const CROP_DATABASE: CropProfile[] = [
    {
        name: 'Wheat',
        emoji: '🌾',
        category: 'grain',
        description: 'Thrives in cool, dry climates with moderate moisture.',
        optimalConditions: {
            soilMoisture: [30, 55],
            temperature: [15, 25],
            humidity: [30, 60],
            rainfall: [1, 8],
            sunlight: [7, 10],
        },
        weights: { soilMoisture: 0.30, temperature: 0.30, humidity: 0.15, rainfall: 0.15, sunlight: 0.10 },
        season: 'Winter / Rabi',
        growthDays: 120,
        waterNeed: 'medium',
    },
    {
        name: 'Rice',
        emoji: '🍚',
        category: 'grain',
        description: 'Requires high moisture and warm, humid conditions.',
        optimalConditions: {
            soilMoisture: [70, 95],
            temperature: [22, 35],
            humidity: [60, 90],
            rainfall: [10, 30],
            sunlight: [5, 9],
        },
        weights: { soilMoisture: 0.35, temperature: 0.25, humidity: 0.20, rainfall: 0.15, sunlight: 0.05 },
        season: 'Kharif / Summer',
        growthDays: 150,
        waterNeed: 'high',
    },
    {
        name: 'Maize',
        emoji: '🌽',
        category: 'grain',
        description: 'Adaptable crop that prefers warm temperatures and adequate moisture.',
        optimalConditions: {
            soilMoisture: [40, 70],
            temperature: [20, 32],
            humidity: [40, 75],
            rainfall: [4, 15],
            sunlight: [6, 10],
        },
        weights: { soilMoisture: 0.25, temperature: 0.30, humidity: 0.15, rainfall: 0.15, sunlight: 0.15 },
        season: 'Kharif',
        growthDays: 90,
        waterNeed: 'medium',
    },
    {
        name: 'Tomato',
        emoji: '🍅',
        category: 'vegetable',
        description: 'Needs warm days, cooler nights and moderate consistent moisture.',
        optimalConditions: {
            soilMoisture: [45, 70],
            temperature: [20, 28],
            humidity: [40, 70],
            rainfall: [3, 12],
            sunlight: [7, 11],
        },
        weights: { soilMoisture: 0.30, temperature: 0.25, humidity: 0.20, rainfall: 0.10, sunlight: 0.15 },
        season: 'Spring / Summer',
        growthDays: 75,
        waterNeed: 'medium',
    },
    {
        name: 'Potato',
        emoji: '🥔',
        category: 'vegetable',
        description: 'Cool-season crop requiring well-drained soil and consistent moisture.',
        optimalConditions: {
            soilMoisture: [40, 65],
            temperature: [10, 22],
            humidity: [45, 75],
            rainfall: [3, 10],
            sunlight: [6, 9],
        },
        weights: { soilMoisture: 0.30, temperature: 0.30, humidity: 0.15, rainfall: 0.15, sunlight: 0.10 },
        season: 'Winter / Spring',
        growthDays: 80,
        waterNeed: 'medium',
    },
    {
        name: 'Sugarcane',
        emoji: '🎋',
        category: 'cash-crop',
        description: 'Tropical crop demanding high heat, rainfall and humidity.',
        optimalConditions: {
            soilMoisture: [60, 85],
            temperature: [25, 38],
            humidity: [65, 90],
            rainfall: [15, 35],
            sunlight: [7, 12],
        },
        weights: { soilMoisture: 0.25, temperature: 0.30, humidity: 0.20, rainfall: 0.15, sunlight: 0.10 },
        season: 'Year-round (Tropical)',
        growthDays: 365,
        waterNeed: 'high',
    },
    {
        name: 'Cotton',
        emoji: '☁️',
        category: 'cash-crop',
        description: 'Requires long warm season with moderate water and high sunlight.',
        optimalConditions: {
            soilMoisture: [35, 60],
            temperature: [23, 35],
            humidity: [30, 65],
            rainfall: [2, 10],
            sunlight: [8, 12],
        },
        weights: { soilMoisture: 0.20, temperature: 0.30, humidity: 0.15, rainfall: 0.15, sunlight: 0.20 },
        season: 'Kharif / Summer',
        growthDays: 160,
        waterNeed: 'low',
    },
    {
        name: 'Soybean',
        emoji: '🫘',
        category: 'legume',
        description: 'Warm-season legume fixing nitrogen, grows well with adequate rainfall.',
        optimalConditions: {
            soilMoisture: [45, 70],
            temperature: [20, 30],
            humidity: [50, 80],
            rainfall: [5, 18],
            sunlight: [6, 10],
        },
        weights: { soilMoisture: 0.25, temperature: 0.25, humidity: 0.20, rainfall: 0.20, sunlight: 0.10 },
        season: 'Kharif',
        growthDays: 100,
        waterNeed: 'medium',
    },
    {
        name: 'Sunflower',
        emoji: '🌻',
        category: 'cash-crop',
        description: 'Drought-tolerant, needs high sunlight and moderate temperatures.',
        optimalConditions: {
            soilMoisture: [25, 55],
            temperature: [18, 30],
            humidity: [25, 60],
            rainfall: [1, 8],
            sunlight: [8, 12],
        },
        weights: { soilMoisture: 0.20, temperature: 0.25, humidity: 0.15, rainfall: 0.15, sunlight: 0.25 },
        season: 'Spring / Summer',
        growthDays: 80,
        waterNeed: 'low',
    },
    {
        name: 'Banana',
        emoji: '🍌',
        category: 'fruit',
        description: 'Tropical fruit requiring hot, humid conditions and high rainfall.',
        optimalConditions: {
            soilMoisture: [60, 85],
            temperature: [26, 38],
            humidity: [70, 95],
            rainfall: [18, 40],
            sunlight: [6, 10],
        },
        weights: { soilMoisture: 0.25, temperature: 0.25, humidity: 0.25, rainfall: 0.15, sunlight: 0.10 },
        season: 'Year-round (Tropical)',
        growthDays: 270,
        waterNeed: 'high',
    },
];

// ─────────────────────────────────────────────
//  ML Model Scoring Functions
// ─────────────────────────────────────────────

/**
 * Gaussian-like suitability function.
 * Returns 100 when value is in [optMin, optMax], decays outside.
 */
function featureSuitability(
    value: number,
    optMin: number,
    optMax: number
): number {
    if (value >= optMin && value <= optMax) return 100;

    const midpoint = (optMin + optMax) / 2;
    const spread = (optMax - optMin) / 2 + 1; // tolerance zone
    const distance = value < optMin ? optMin - value : value - optMax;

    // Exponential decay (Gaussian-inspired)
    const score = 100 * Math.exp(-0.5 * Math.pow(distance / spread, 2));
    return Math.max(0, score);
}

/**
 * Core ML Prediction: weighted multi-feature scoring
 * Simulates a trained Random Forest / ensemble model.
 */
function scoreCrop(crop: CropProfile, data: AgriculturalData): number {
    const { optimalConditions: opt, weights: w } = crop;

    const scores = {
        soilMoisture: featureSuitability(data.soilMoisture, opt.soilMoisture[0], opt.soilMoisture[1]),
        temperature: featureSuitability(data.temperature, opt.temperature[0], opt.temperature[1]),
        humidity: featureSuitability(data.humidity, opt.humidity[0], opt.humidity[1]),
        rainfall: featureSuitability(data.rainfall, opt.rainfall[0], opt.rainfall[1]),
        sunlight: featureSuitability(data.sunlight, opt.sunlight[0], opt.sunlight[1]),
    };

    const weighted =
        scores.soilMoisture * w.soilMoisture +
        scores.temperature * w.temperature +
        scores.humidity * w.humidity +
        scores.rainfall * w.rainfall +
        scores.sunlight * w.sunlight;

    return weighted;
}

// ─────────────────────────────────────────────
//  Output Types
// ─────────────────────────────────────────────

export interface CropPrediction {
    crop: CropProfile;
    suitabilityScore: number;   // 0–100
    confidence: number;          // 0–100 (how distinct this crop is vs others)
    rank: number;
    featureBreakdown: {
        feature: string;
        score: number;
        value: number;
        optimalRange: string;
        status: 'optimal' | 'warning' | 'poor';
    }[];
}

export interface CropPredictionResult {
    topPredictions: CropPrediction[];   // Top 5 ranked crops
    bestCrop: CropPrediction;
    modelVersion: string;
    inferenceMs: number;
}

// ─────────────────────────────────────────────
//  Main Prediction Function
// ─────────────────────────────────────────────

export function predictCrops(data: AgriculturalData): CropPredictionResult {
    const start = performance.now();

    // Score all crops
    const scored = CROP_DATABASE.map((crop) => {
        const score = scoreCrop(crop, data);
        return { crop, score };
    });

    // Sort descending by score
    scored.sort((a, b) => b.score - a.score);

    const topScore = scored[0].score;
    const secondScore = scored[1]?.score ?? 0;

    // Build top-5 predictions
    const topPredictions: CropPrediction[] = scored.slice(0, 5).map((item, idx) => {
        const { crop, score } = item;
        const { optimalConditions: opt, weights: w } = crop;

        // Confidence: how much the best crop leads its nearest competitor
        const gapToNext = idx === 0 ? Math.min(100, ((topScore - secondScore) / topScore) * 200 + 60) : score;
        const confidence = idx === 0 ? Math.round(Math.min(98, gapToNext)) : Math.round(score * 0.9);

        const featureBreakdown = [
            {
                feature: 'Soil Moisture',
                score: featureSuitability(data.soilMoisture, opt.soilMoisture[0], opt.soilMoisture[1]),
                value: data.soilMoisture,
                optimalRange: `${opt.soilMoisture[0]}–${opt.soilMoisture[1]}%`,
                weight: w.soilMoisture,
            },
            {
                feature: 'Temperature',
                score: featureSuitability(data.temperature, opt.temperature[0], opt.temperature[1]),
                value: data.temperature,
                optimalRange: `${opt.temperature[0]}–${opt.temperature[1]}°C`,
                weight: w.temperature,
            },
            {
                feature: 'Humidity',
                score: featureSuitability(data.humidity, opt.humidity[0], opt.humidity[1]),
                value: data.humidity,
                optimalRange: `${opt.humidity[0]}–${opt.humidity[1]}%`,
                weight: w.humidity,
            },
            {
                feature: 'Rainfall',
                score: featureSuitability(data.rainfall, opt.rainfall[0], opt.rainfall[1]),
                value: data.rainfall,
                optimalRange: `${opt.rainfall[0]}–${opt.rainfall[1]}mm`,
                weight: w.rainfall,
            },
            {
                feature: 'Sunlight',
                score: featureSuitability(data.sunlight, opt.sunlight[0], opt.sunlight[1]),
                value: data.sunlight,
                optimalRange: `${opt.sunlight[0]}–${opt.sunlight[1]}h`,
                weight: w.sunlight,
            },
        ].map((f) => ({
            ...f,
            status: (f.score >= 75 ? 'optimal' : f.score >= 40 ? 'warning' : 'poor') as 'optimal' | 'warning' | 'poor',
        }));

        return {
            crop,
            suitabilityScore: Math.round(score),
            confidence,
            rank: idx + 1,
            featureBreakdown,
        };
    });

    const inferenceMs = Math.round(performance.now() - start);

    return {
        topPredictions,
        bestCrop: topPredictions[0],
        modelVersion: 'AgriWise-ML v2.1',
        inferenceMs,
    };
}

/**
 * Returns which conditions are most limiting for the best crop
 */
export function getLimitingFactors(prediction: CropPrediction): string[] {
    return prediction.featureBreakdown
        .filter((f) => f.status !== 'optimal')
        .sort((a, b) => a.score - b.score)
        .map((f) => f.feature);
}
