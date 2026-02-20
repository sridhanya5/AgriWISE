export interface AgriculturalData {
  soilMoisture: number; // 0-100%
  temperature: number; // Celsius
  humidity: number; // 0-100%
  rainfall: number; // mm
  sunlight: number; // hours
}

export interface Recommendation {
  type: 'irrigation' | 'temperature' | 'humidity' | 'general';
  severity: 'optimal' | 'warning' | 'critical';
  title: string;
  description: string;
  action: string;
}

export interface CropCondition {
  overall: 'excellent' | 'good' | 'fair' | 'poor';
  score: number;
  factors: {
    name: string;
    status: 'optimal' | 'warning' | 'critical';
    value: number;
    optimalRange: string;
  }[];
}

export function analyzeConditions(data: AgriculturalData): {
  recommendations: Recommendation[];
  cropCondition: CropCondition;
  irrigationRequired: boolean;
  irrigationAmount: number;
} {
  const recommendations: Recommendation[] = [];
  let irrigationRequired = false;
  let irrigationAmount = 0;

  // Soil Moisture Analysis
  if (data.soilMoisture < 20) {
    irrigationRequired = true;
    irrigationAmount = Math.round((40 - data.soilMoisture) * 2.5);
    recommendations.push({
      type: 'irrigation',
      severity: 'critical',
      title: 'Critical: Immediate Irrigation Required',
      description: `Soil moisture at ${data.soilMoisture}% is critically low. Crops are at risk of drought stress.`,
      action: `Apply ${irrigationAmount}mm of water immediately to bring moisture to optimal levels.`
    });
  } else if (data.soilMoisture < 35) {
    irrigationRequired = true;
    irrigationAmount = Math.round((40 - data.soilMoisture) * 2);
    recommendations.push({
      type: 'irrigation',
      severity: 'warning',
      title: 'Irrigation Recommended',
      description: `Soil moisture at ${data.soilMoisture}% is below optimal range. Schedule irrigation soon.`,
      action: `Apply ${irrigationAmount}mm of water within the next 24 hours.`
    });
  } else if (data.soilMoisture > 80) {
    recommendations.push({
      type: 'irrigation',
      severity: 'warning',
      title: 'Excess Moisture Warning',
      description: `Soil moisture at ${data.soilMoisture}% is too high. Risk of root rot and fungal diseases.`,
      action: 'Suspend irrigation and ensure proper drainage. Monitor for signs of waterlogging.'
    });
  } else {
    recommendations.push({
      type: 'irrigation',
      severity: 'optimal',
      title: 'Soil Moisture Optimal',
      description: `Soil moisture at ${data.soilMoisture}% is within the ideal range.`,
      action: 'Maintain current irrigation schedule.'
    });
  }

  // Temperature Analysis
  if (data.temperature > 35) {
    recommendations.push({
      type: 'temperature',
      severity: 'critical',
      title: 'Heat Stress Alert',
      description: `Temperature at ${data.temperature}°C exceeds safe threshold. Crops may experience heat stress.`,
      action: 'Apply shade covers, increase irrigation frequency, and consider evaporative cooling.'
    });
  } else if (data.temperature < 10) {
    recommendations.push({
      type: 'temperature',
      severity: 'critical',
      title: 'Cold Stress Warning',
      description: `Temperature at ${data.temperature}°C is below optimal. Risk of frost damage.`,
      action: 'Deploy frost protection measures. Consider row covers or heating solutions.'
    });
  } else if (data.temperature >= 20 && data.temperature <= 30) {
    recommendations.push({
      type: 'temperature',
      severity: 'optimal',
      title: 'Temperature Optimal',
      description: `Temperature at ${data.temperature}°C is ideal for crop growth.`,
      action: 'No action required. Continue monitoring.'
    });
  } else {
    recommendations.push({
      type: 'temperature',
      severity: 'warning',
      title: 'Temperature Advisory',
      description: `Temperature at ${data.temperature}°C is outside optimal range but acceptable.`,
      action: 'Monitor closely and prepare mitigation measures if conditions persist.'
    });
  }

  // Humidity Analysis
  if (data.humidity > 85) {
    recommendations.push({
      type: 'humidity',
      severity: 'warning',
      title: 'High Humidity Alert',
      description: `Humidity at ${data.humidity}% increases disease risk. Watch for fungal infections.`,
      action: 'Improve air circulation, reduce canopy density, apply preventive fungicides if needed.'
    });
  } else if (data.humidity < 30) {
    recommendations.push({
      type: 'humidity',
      severity: 'warning',
      title: 'Low Humidity Warning',
      description: `Humidity at ${data.humidity}% may increase transpiration stress on crops.`,
      action: 'Increase irrigation slightly and consider misting systems.'
    });
  } else {
    recommendations.push({
      type: 'humidity',
      severity: 'optimal',
      title: 'Humidity Optimal',
      description: `Humidity at ${data.humidity}% is within ideal range.`,
      action: 'Maintain current conditions.'
    });
  }

  // Calculate crop condition
  const factors = [
    {
      name: 'Soil Moisture',
      status: getStatus(data.soilMoisture, 35, 65, 20, 80),
      value: data.soilMoisture,
      optimalRange: '35-65%'
    },
    {
      name: 'Temperature',
      status: getStatus(data.temperature, 20, 30, 10, 35),
      value: data.temperature,
      optimalRange: '20-30°C'
    },
    {
      name: 'Humidity',
      status: getStatus(data.humidity, 40, 70, 30, 85),
      value: data.humidity,
      optimalRange: '40-70%'
    },
    {
      name: 'Rainfall',
      status: getStatus(data.rainfall, 2, 15, 0, 30),
      value: data.rainfall,
      optimalRange: '2-15mm/day'
    },
    {
      name: 'Sunlight',
      status: getStatus(data.sunlight, 6, 10, 4, 12),
      value: data.sunlight,
      optimalRange: '6-10 hours'
    }
  ];

  const score = calculateOverallScore(factors);
  const overall = score >= 85 ? 'excellent' : score >= 70 ? 'good' : score >= 50 ? 'fair' : 'poor';

  return {
    recommendations,
    cropCondition: { overall, score, factors },
    irrigationRequired,
    irrigationAmount
  };
}

function getStatus(value: number, optMin: number, optMax: number, warnMin: number, warnMax: number): 'optimal' | 'warning' | 'critical' {
  if (value >= optMin && value <= optMax) return 'optimal';
  if (value >= warnMin && value <= warnMax) return 'warning';
  return 'critical';
}

function calculateOverallScore(factors: { status: 'optimal' | 'warning' | 'critical' }[]): number {
  const scores = { optimal: 100, warning: 60, critical: 20 };
  const total = factors.reduce((sum, f) => sum + scores[f.status], 0);
  return Math.round(total / factors.length);
}


export function generateHistoricalData(days: number = 7): { date: string; soilMoisture: number; temperature: number; humidity: number }[] {
  const data = [];
  const today = new Date();

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);

    data.push({
      date: date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
      soilMoisture: 30 + Math.random() * 40,
      temperature: 18 + Math.random() * 15,
      humidity: 40 + Math.random() * 35
    });
  }

  return data;
}

// AI Model Simulation
export interface PredictionResult {
  yield: number; // Predicted yield percentage
  pestRisk: number; // Predicted pest risk percentage
  confidence: number; // Model confidence
  trend: 'increasing' | 'decreasing' | 'stable';
}

function calculateFactorScore(val: number, optMin: number, optMax: number): number {
  if (val >= optMin && val <= optMax) return 100;
  const dist = Math.min(Math.abs(val - optMin), Math.abs(val - optMax));
  return Math.max(0, 100 - dist * 5); // Penalty of 5 points per unit deviation
}

// Mock AI Model for Yield Prediction
export function predictYield(data: AgriculturalData, historicalTrends: any[]): PredictionResult {
  // 1. Feature Engineering (Simplified)
  const moistureScore = calculateFactorScore(data.soilMoisture, 35, 65);
  const tempScore = calculateFactorScore(data.temperature, 20, 30);
  const humidityScore = calculateFactorScore(data.humidity, 40, 70);
  const rainScore = calculateFactorScore(data.rainfall, 2, 15);
  const sunScore = calculateFactorScore(data.sunlight, 6, 10);

  // 2. Weighted Model Assessment (Logistic Regression Simulation)
  // Weights derived from "training" (mock weights)
  const wM = 0.35, wT = 0.25, wH = 0.15, wR = 0.15, wS = 0.10;

  const rawYield = (
    (moistureScore * wM) +
    (tempScore * wT) +
    (humidityScore * wH) +
    (rainScore * wR) +
    (sunScore * wS)
  );

  // Add some non-linearity/noise to simulate complex model behavior
  const adjustedYield = Math.min(100, Math.max(0, rawYield + (Math.random() * 5 - 2.5)));

  // 3. Pest Risk Prediction (Rule-based Heuristic Model)
  let pestRisk = 10;
  if (data.humidity > 80 && data.temperature > 25) pestRisk += 40; // High risk conditions
  if (data.soilMoisture > 85) pestRisk += 25;

  // 4. Trend Analysis
  // Simple comparison with last historical data point if available (mock logic)
  const trend = adjustedYield > 80 ? 'increasing' : (adjustedYield < 50 ? 'decreasing' : 'stable');

  return {
    yield: Math.round(adjustedYield),
    pestRisk: Math.min(100, pestRisk),
    confidence: 85 + Math.round(Math.random() * 10), // Mock confidence score
    trend
  };
}

// Real-time Data Simulator (Random Walk)
export function simulateRealTimeUpdate(current: AgriculturalData): AgriculturalData {
  const walk = (val: number, min: number, max: number, volatility: number) => {
    let change = (Math.random() - 0.5) * volatility;
    let newValue = val + change;
    return Math.max(min, Math.min(max, newValue));
  };

  return {
    soilMoisture: walk(current.soilMoisture, 0, 100, 2),
    temperature: walk(current.temperature, -10, 50, 0.5),
    humidity: walk(current.humidity, 0, 100, 1.5),
    rainfall: Math.max(0, current.rainfall), // Rainfall doesn't random walk usually, but let's keep it static-ish
    sunlight: current.sunlight // Constant for short intervals
  };
}

