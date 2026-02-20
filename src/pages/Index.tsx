import { useState, useMemo, useEffect, useCallback } from 'react';
import { Header } from '@/components/Header';
import { ParameterInput } from '@/components/ParameterInput';
import { GaugeChart } from '@/components/GaugeChart';
import { RecommendationCard } from '@/components/RecommendationCard';
import { CropConditionCard } from '@/components/CropConditionCard';
import { IrrigationStatus } from '@/components/IrrigationStatus';
import { HistoricalChart } from '@/components/HistoricalChart';
import { AgriculturalData, analyzeConditions, predictYield, simulateRealTimeUpdate, generateHistoricalData } from '@/lib/decisionEngine';
import { predictCrops } from '@/lib/cropPredictionModel';
import { CropPredictionCard } from '@/components/CropPredictionCard';
import { WeatherPanel } from '@/components/WeatherPanel';
import { Brain, Zap, BarChart3, Radio, Sliders, Cloud } from 'lucide-react';
import { YieldPredictionCard } from '@/components/YieldPredictionCard';

interface IndexProps {
  data: AgriculturalData;
  setData: React.Dispatch<React.SetStateAction<AgriculturalData>>;
}

const Index = ({ data, setData }: IndexProps) => {

  const [isRealTime, setIsRealTime] = useState(false);
  const [inputMode, setInputMode] = useState<'weather' | 'manual'>('weather');
  const [currentLocation, setCurrentLocation] = useState<string>('Detecting location...');

  // When weather data fetched → update agricultural data
  const handleWeatherFetched = useCallback((weatherData: AgriculturalData, locationName?: string) => {
    if (inputMode === 'weather') {
      setData(weatherData);
      if (locationName) setCurrentLocation(locationName);
    }
  }, [inputMode]);

  // Simulate Real-time Data
  useEffect(() => {
    if (!isRealTime) return;
    const interval = setInterval(() => {
      setData(prev => simulateRealTimeUpdate(prev));
    }, 2000);
    return () => clearInterval(interval);
  }, [isRealTime]);

  const analysis = useMemo(() => analyzeConditions(data), [data]);
  const prediction = useMemo(() => predictYield(data, generateHistoricalData()), [data]);
  const cropPrediction = useMemo(() => predictCrops(data), [data]);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden gradient-hero py-12 px-4">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_70%)]" />
        <div className="container relative">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-primary-foreground text-sm mb-4 animate-fade-in">
              <Brain className="w-4 h-4" />
              <span>AI-Powered Analysis · {inputMode === 'weather' ? `Live: ${currentLocation}` : 'Manual Entry'}</span>
            </div>

            <button
              onClick={() => setIsRealTime(!isRealTime)}
              className={`absolute top-0 right-0 m-4 px-4 py-2 rounded-full flex items-center gap-2 transition-all ${isRealTime ? 'bg-red-500/20 text-red-100 hover:bg-red-500/30' : 'bg-green-500/20 text-green-100 hover:bg-green-500/30'}`}
            >
              <Radio className={`w-4 h-4 ${isRealTime ? 'animate-pulse' : ''}`} />
              {isRealTime ? 'Stop Simulation' : 'Simulate Live Feed'}
            </button>
            <h1 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-3 animate-slide-in">
              Precision Agriculture Decision Engine
            </h1>
            <p className="text-primary-foreground/80 text-lg animate-fade-in" style={{ animationDelay: '100ms' }}>
              Real-time weather data from OpenWeatherMap with AI-powered crop recommendations.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            {[
              { label: 'Soil Moisture', value: `${Math.round(data.soilMoisture)}%`, icon: '💧' },
              { label: 'Temperature', value: `${Math.round(data.temperature)}°C`, icon: '🌡️' },
              { label: 'Humidity', value: `${Math.round(data.humidity)}%`, icon: '💨' },
              { label: 'Health Score', value: `${analysis.cropCondition.score}%`, icon: '🌱' },
            ].map((stat, i) => (
              <div
                key={stat.label}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-4 animate-scale-in"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xl">{stat.icon}</span>
                  <span className="text-sm text-primary-foreground/70">{stat.label}</span>
                </div>
                <span className="text-2xl font-bold text-primary-foreground">{stat.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <main className="container py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column — Input Source */}
          <div className="lg:col-span-1 space-y-4">
            {/* Mode Toggle */}
            <div className="glass-card p-1 flex gap-1">
              <button
                onClick={() => setInputMode('weather')}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all
                  ${inputMode === 'weather' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
              >
                <Cloud className="w-4 h-4" /> Live Weather
              </button>
              <button
                onClick={() => setInputMode('manual')}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all
                  ${inputMode === 'manual' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
              >
                <Sliders className="w-4 h-4" /> Manual
              </button>
            </div>

            {/* Sticky panel */}
            <div className="sticky top-24 space-y-4 max-h-[calc(100vh-7rem)] overflow-y-auto pr-0.5" style={{ scrollbarWidth: 'none' }}>
              {inputMode === 'weather' ? (
                <WeatherPanel onDataFetched={handleWeatherFetched} />
              ) : (
                <div className="glass-card p-6">
                  <ParameterInput data={data} onChange={setData} />
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Analysis & Results */}
          <div className="lg:col-span-2 space-y-8">
            {/* Gauges Row */}
            <div className="glass-card p-4">
              <div className="flex items-center gap-2 mb-4 px-2">
                <BarChart3 className="w-5 h-5 text-primary" />
                <h3 className="font-semibold">
                  Real-Time Sensor Readings
                  {inputMode === 'weather' && (
                    <span className="ml-2 text-xs bg-sky-500/15 text-sky-400 border border-sky-500/20 px-2 py-0.5 rounded-full">
                      📡 Live Weather
                    </span>
                  )}
                </h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                <GaugeChart
                  value={data.soilMoisture}
                  min={0} max={100}
                  label="Soil Moisture"
                  unit="%" optimalMin={35} optimalMax={65}
                />
                <GaugeChart
                  value={data.temperature}
                  min={-10} max={50}
                  label="Temperature"
                  unit="°C" optimalMin={20} optimalMax={30}
                />
                <GaugeChart
                  value={data.humidity}
                  min={0} max={100}
                  label="Humidity"
                  unit="%" optimalMin={40} optimalMax={70}
                />
              </div>
            </div>

            {/* AI Yield Forecast */}
            <YieldPredictionCard prediction={prediction} />

            {/* ML Crop Recommendation Engine */}
            <CropPredictionCard result={cropPrediction} />

            {/* Irrigation & Crop Status */}
            <div className="grid md:grid-cols-2 gap-6">
              <IrrigationStatus
                required={analysis.irrigationRequired}
                amount={analysis.irrigationAmount}
                soilMoisture={data.soilMoisture}
              />
              <CropConditionCard condition={analysis.cropCondition} />
            </div>

            {/* Recommendations */}
            <div className="glass-card p-6">
              <div className="flex items-center gap-2 mb-6">
                <div className="p-2 rounded-lg bg-accent/20">
                  <Zap className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">AI Recommendations</h3>
                  <p className="text-sm text-muted-foreground">Intelligent decisions based on current conditions</p>
                </div>
              </div>

              <div className="space-y-4">
                {analysis.recommendations.map((rec, index) => (
                  <RecommendationCard
                    key={`${rec.type}-${rec.severity}`}
                    recommendation={rec}
                    index={index}
                  />
                ))}
              </div>
            </div>

            {/* Historical Chart */}
            <HistoricalChart />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t bg-muted/30 py-6 mt-12">
        <div className="container text-center">
          <p className="text-sm text-muted-foreground">
            AgriWise Engine · Weather data by OpenWeatherMap · AI crop predictions powered by AgriWise-ML v2.1
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
