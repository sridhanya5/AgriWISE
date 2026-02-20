import { Header } from '@/components/Header';
import { useMemo } from 'react';
import {
    LineChart, Line, BarChart, Bar, AreaChart, Area,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { TrendingUp, TrendingDown, Minus, BarChart3, Droplets, Thermometer, Wind, Sprout } from 'lucide-react';
import { generateHistoricalData } from '@/lib/decisionEngine';

function generateExtendedData() {
    const base = generateHistoricalData(14);
    return base.map((d, i) => ({
        ...d,
        rainfall: parseFloat((Math.random() * 15).toFixed(1)),
        sunlight: parseFloat((5 + Math.random() * 6).toFixed(1)),
        yield: Math.round(50 + Math.sin(i / 3) * 20 + Math.random() * 10),
        pestRisk: Math.round(10 + Math.random() * 40),
    }));
}

function generateForecastData() {
    const today = new Date();
    const forecast = [];
    const conditions = ['Sunny', 'Partly Cloudy', 'Cloudy', 'Light Rain', 'Moderate Rain', 'Clear Sky'];

    for (let i = 1; i <= 7; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);

        forecast.push({
            date: date.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' }),
            temperature: Math.round(24 + Math.sin(i / 2) * 5 + Math.random() * 3),
            soilMoisture: Math.round(55 - (i * 2.5) + Math.random() * 5), // Drying trend
            pestRisk: Math.round(20 + i * 4 + Math.random() * 5), // Increasing risk
            yieldConfidence: Math.round(85 + Math.cos(i / 4) * 10),
            condition: conditions[Math.floor(Math.random() * conditions.length)],
            precip: Math.random() > 0.7 ? parseFloat((Math.random() * 10).toFixed(1)) : 0
        });
    }
    return forecast;
}

const CROP_YIELD_DATA = [
    { crop: 'Wheat 🌾', yield: 82, target: 85 },
    { crop: 'Maize 🌽', yield: 71, target: 80 },
    { crop: 'Rice 🍚', yield: 88, target: 90 },
    { crop: 'Tomato 🍅', yield: 45, target: 75 },
    { crop: 'Potato 🥔', yield: 91, target: 88 },
    { crop: 'Sugarcane 🎋', yield: 76, target: 80 },
];

const KPI = [
    { label: 'Avg Yield', value: '78%', change: +3.2, icon: <Sprout className="w-5 h-5" />, color: 'text-green-400' },
    { label: 'Water Used', value: '2,410 L', change: -8.5, icon: <Droplets className="w-5 h-5" />, color: 'text-blue-400' },
    { label: 'Avg Temp', value: '24.3°C', change: +1.1, icon: <Thermometer className="w-5 h-5" />, color: 'text-orange-400' },
    { label: 'Avg Humidity', value: '58%', change: -2.3, icon: <Wind className="w-5 h-5" />, color: 'text-purple-400' },
];

export default function Analytics() {
    const data = useMemo(() => generateExtendedData(), []);
    const forecast = useMemo(() => generateForecastData(), []);

    return (
        <div className="min-h-screen bg-background">
            <Header />

            {/* Hero */}
            <section className="gradient-hero py-10 px-4">
                <div className="container">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-primary-foreground text-sm mb-3">
                        <BarChart3 className="w-4 h-4" />
                        <span>Farm Analytics — Last 14 Days</span>
                    </div>
                    <h1 className="text-3xl font-display font-bold text-primary-foreground">Analytics Overview</h1>
                    <p className="text-primary-foreground/70 mt-1">Real-time performance insights across all fields</p>

                    {/* KPI Row */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                        {KPI.map((kpi) => (
                            <div key={kpi.label} className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                                <div className={`flex items-center gap-2 mb-1 ${kpi.color}`}>
                                    {kpi.icon}
                                    <span className="text-xs text-primary-foreground/70">{kpi.label}</span>
                                </div>
                                <div className="text-2xl font-bold text-primary-foreground">{kpi.value}</div>
                                <div className={`text-xs flex items-center gap-1 mt-1 ${kpi.change > 0 ? 'text-green-300' : 'text-red-300'}`}>
                                    {kpi.change > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                                    {kpi.change > 0 ? '+' : ''}{kpi.change}% vs last week
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <main className="container py-8 space-y-8">
                {/* Soil Moisture & Humidity Over Time */}
                <div className="glass-card p-6">
                    <div className="flex items-center gap-2 mb-6">
                        <Droplets className="w-5 h-5 text-blue-400" />
                        <h2 className="font-semibold text-lg">Soil Moisture & Humidity Trends</h2>
                    </div>
                    <ResponsiveContainer width="100%" height={280}>
                        <AreaChart data={data} margin={{ top: 4, right: 20, bottom: 0, left: 0 }}>
                            <defs>
                                <linearGradient id="moistureGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="humidityGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                            <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#888' }} />
                            <YAxis tick={{ fontSize: 11, fill: '#888' }} domain={[0, 100]} />
                            <Tooltip
                                contentStyle={{ background: 'rgba(15,15,25,0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10 }}
                                labelStyle={{ color: '#ccc', fontSize: 12 }}
                            />
                            <Legend wrapperStyle={{ fontSize: 12 }} />
                            <Area type="monotone" dataKey="soilMoisture" name="Soil Moisture %" stroke="#3b82f6" fill="url(#moistureGrad)" strokeWidth={2} dot={false} />
                            <Area type="monotone" dataKey="humidity" name="Humidity %" stroke="#a855f7" fill="url(#humidityGrad)" strokeWidth={2} dot={false} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                {/* Temperature & Rainfall */}
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="glass-card p-6">
                        <div className="flex items-center gap-2 mb-6">
                            <Thermometer className="w-5 h-5 text-orange-400" />
                            <h2 className="font-semibold">Temperature Trend (°C)</h2>
                        </div>
                        <ResponsiveContainer width="100%" height={220}>
                            <LineChart data={data} margin={{ top: 4, right: 10, bottom: 0, left: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                                <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#888' }} />
                                <YAxis tick={{ fontSize: 10, fill: '#888' }} />
                                <Tooltip
                                    contentStyle={{ background: 'rgba(15,15,25,0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10 }}
                                    labelStyle={{ color: '#ccc', fontSize: 12 }}
                                />
                                <Line type="monotone" dataKey="temperature" name="Temp °C" stroke="#f97316" strokeWidth={2.5} dot={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="glass-card p-6">
                        <div className="flex items-center gap-2 mb-6">
                            <Wind className="w-5 h-5 text-cyan-400" />
                            <h2 className="font-semibold">Daily Rainfall (mm)</h2>
                        </div>
                        <ResponsiveContainer width="100%" height={220}>
                            <BarChart data={data} margin={{ top: 4, right: 10, bottom: 0, left: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                                <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#888' }} />
                                <YAxis tick={{ fontSize: 10, fill: '#888' }} />
                                <Tooltip
                                    contentStyle={{ background: 'rgba(15,15,25,0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10 }}
                                    labelStyle={{ color: '#ccc', fontSize: 12 }}
                                />
                                <Bar dataKey="rainfall" name="Rainfall mm" fill="#06b6d4" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* AI 7-Day Predictive Section */}
                <div className="space-y-6 pt-4">
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-primary/20 text-primary">
                            <TrendingUp className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold font-display text-white">AI 7-Day Predictive Analytics</h2>
                            <p className="text-muted-foreground text-sm">Forward-looking projections based on deep-learning climate models</p>
                        </div>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Forecast Chart */}
                        <div className="lg:col-span-2 glass-card p-6 border-l-4 border-l-primary/60">
                            <div className="flex items-center justify-between mb-8">
                                <div className="flex items-center gap-2">
                                    <Sprout className="w-5 h-5 text-green-400" />
                                    <h3 className="font-semibold">Future Growth & Risk Projection</h3>
                                </div>
                                <div className="text-[10px] uppercase tracking-widest bg-white/5 px-2 py-1 rounded text-muted-foreground">
                                    Prediction Model v2.1
                                </div>
                            </div>
                            <ResponsiveContainer width="100%" height={300}>
                                <AreaChart data={forecast}>
                                    <defs>
                                        <linearGradient id="moistPred" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="riskPred" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2} />
                                            <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                    <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#888' }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fontSize: 10, fill: '#888' }} axisLine={false} tickLine={false} />
                                    <Tooltip
                                        contentStyle={{ background: 'rgba(15,15,25,0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, boxShadow: '0 10px 15px -3px rgba(0,0,0,0.5)' }}
                                    />
                                    <Area type="monotone" dataKey="soilMoisture" name="Est. Soil Moisture %" stroke="#3b82f6" fill="url(#moistPred)" strokeWidth={3} />
                                    <Area type="monotone" dataKey="pestRisk" name="Predicted Pest Risk" stroke="#ef4444" fill="url(#riskPred)" strokeWidth={3} />
                                    <Line type="monotone" dataKey="yieldConfidence" name="Yield Confidence %" stroke="#22c55e" strokeDasharray="5 5" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>

                        {/* Daily Weather Forecast List */}
                        <div className="lg:col-span-1 space-y-3">
                            <h3 className="text-sm font-semibold text-muted-foreground px-1 uppercase tracking-wider mb-4 flex items-center gap-2">
                                <Wind className="w-4 h-4" /> 7-Day Weather Outlook
                            </h3>
                            <div className="space-y-2 h-[350px] overflow-y-auto pr-2 custom-scrollbar">
                                {forecast.map((f, i) => (
                                    <div key={i} className="bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/[0.07] p-3 rounded-xl transition-all flex items-center justify-between group">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 text-[10px] font-bold text-muted-foreground leading-tight">
                                                {f.date.split(',')[0]}<br />{f.date.split(',')[1]}
                                            </div>
                                            <div className="w-8 h-8 rounded-lg bg-background/40 flex items-center justify-center text-lg">
                                                {f.precip > 5 ? '🌧️' : f.precip > 0 ? '🌦️' : f.temperature > 28 ? '☀️' : '🌤️'}
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold text-white">{f.condition}</p>
                                                <p className="text-[10px] text-muted-foreground">Precip: {f.precip}mm</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-lg font-bold text-primary">{f.temperature}°C</p>
                                            <div className="flex justify-end gap-1">
                                                <div className={`w-1 h-3 rounded-full ${f.pestRisk > 40 ? 'bg-red-500' : 'bg-green-500'}`} />
                                                <div className={`w-1 h-3 rounded-full ${f.soilMoisture < 40 ? 'bg-yellow-500' : 'bg-blue-500'}`} />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Crop Yield Performance */}
                <div className="glass-card p-6">
                    <div className="flex items-center gap-2 mb-6">
                        <Sprout className="w-5 h-5 text-green-400" />
                        <h2 className="font-semibold text-lg">Crop Yield vs Target</h2>
                    </div>
                    <ResponsiveContainer width="100%" height={260}>
                        <BarChart data={CROP_YIELD_DATA} layout="vertical" margin={{ top: 0, right: 20, bottom: 0, left: 80 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" horizontal={false} />
                            <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: '#888' }} />
                            <YAxis type="category" dataKey="crop" tick={{ fontSize: 11, fill: '#ccc' }} />
                            <Tooltip
                                contentStyle={{ background: 'rgba(15,15,25,0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10 }}
                                labelStyle={{ color: '#ccc', fontSize: 12 }}
                            />
                            <Legend wrapperStyle={{ fontSize: 12 }} />
                            <Bar dataKey="yield" name="Actual Yield %" fill="#22c55e" radius={[0, 4, 4, 0]} />
                            <Bar dataKey="target" name="Target %" fill="rgba(255,255,255,0.1)" radius={[0, 4, 4, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </main>
        </div>
    );
}
