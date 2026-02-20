import { Header } from '@/components/Header';
import { useState, useEffect } from 'react';
import { Wifi, WifiOff, Battery, Signal, Thermometer, Droplets, Wind, Sun, Cloud, Activity, RefreshCw } from 'lucide-react';

interface Sensor {
    id: string;
    name: string;
    field: string;
    type: 'moisture' | 'temperature' | 'humidity' | 'light' | 'weather';
    icon: JSX.Element;
    unit: string;
    color: string;
    online: boolean;
    battery: number;
    signal: number;
    value: number;
    min: number;
    max: number;
    optMin: number;
    optMax: number;
    lastSeen: string;
}

const INITIAL_SENSORS: Omit<Sensor, 'value'>[] = [
    { id: 's1', name: 'SM-North-01', field: 'North Field', type: 'moisture', icon: <Droplets className="w-5 h-5" />, unit: '%', color: '#3b82f6', online: true, battery: 87, signal: 95, min: 0, max: 100, optMin: 35, optMax: 65, lastSeen: 'Just now' },
    { id: 's2', name: 'TMP-South-01', field: 'South Paddock', type: 'temperature', icon: <Thermometer className="w-5 h-5" />, unit: '°C', color: '#f97316', online: true, battery: 62, signal: 78, min: -10, max: 50, optMin: 20, optMax: 30, lastSeen: 'Just now' },
    { id: 's3', name: 'HUM-East-01', field: 'East Section', type: 'humidity', icon: <Wind className="w-5 h-5" />, unit: '%', color: '#a855f7', online: true, battery: 91, signal: 88, min: 0, max: 100, optMin: 40, optMax: 70, lastSeen: 'Just now' },
    { id: 's4', name: 'LUX-West-01', field: 'West Block', type: 'light', icon: <Sun className="w-5 h-5" />, unit: 'h', color: '#eab308', online: false, battery: 12, signal: 0, min: 0, max: 14, optMin: 6, optMax: 10, lastSeen: '8 min ago' },
    { id: 's5', name: 'SM-Central-01', field: 'Central Garden', type: 'moisture', icon: <Droplets className="w-5 h-5" />, unit: '%', color: '#3b82f6', online: true, battery: 55, signal: 70, min: 0, max: 100, optMin: 35, optMax: 65, lastSeen: 'Just now' },
    { id: 's6', name: 'WS-River-01', field: 'Riverside Lot', type: 'weather', icon: <Cloud className="w-5 h-5" />, unit: 'mm', color: '#06b6d4', online: true, battery: 78, signal: 82, min: 0, max: 50, optMin: 2, optMax: 15, lastSeen: 'Just now' },
    { id: 's7', name: 'TMP-North-02', field: 'North Field', type: 'temperature', icon: <Thermometer className="w-5 h-5" />, unit: '°C', color: '#f97316', online: true, battery: 45, signal: 92, min: -10, max: 50, optMin: 20, optMax: 30, lastSeen: 'Just now' },
    { id: 's8', name: 'HUM-South-02', field: 'South Paddock', type: 'humidity', icon: <Wind className="w-5 h-5" />, unit: '%', color: '#a855f7', online: false, battery: 5, signal: 0, min: 0, max: 100, optMin: 40, optMax: 70, lastSeen: '15 min ago' },
];

const INITIAL_VALUES: Record<string, number> = {
    s1: 52, s2: 26, s3: 61, s4: 7.5, s5: 60, s6: 4.2, s7: 24, s8: 58,
};

function BatteryBar({ level }: { level: number }) {
    const color = level > 50 ? 'bg-green-500' : level > 20 ? 'bg-yellow-500' : 'bg-red-500';
    return (
        <div className="flex items-center gap-1.5">
            <Battery className={`w-3.5 h-3.5 ${level > 50 ? 'text-green-400' : level > 20 ? 'text-yellow-400' : 'text-red-400'}`} />
            <div className="w-12 h-1.5 rounded-full bg-border/50 overflow-hidden">
                <div className={`h-full rounded-full ${color} transition-all duration-700`} style={{ width: `${level}%` }} />
            </div>
            <span className="text-[10px] text-muted-foreground">{level}%</span>
        </div>
    );
}

function SignalDots({ strength }: { strength: number }) {
    const bars = [25, 50, 75, 100];
    return (
        <div className="flex items-end gap-0.5">
            {bars.map((threshold, i) => (
                <div
                    key={i}
                    className={`w-1 rounded-sm transition-all duration-500 ${strength >= threshold ? 'bg-green-400' : 'bg-border/50'}`}
                    style={{ height: `${(i + 1) * 4}px` }}
                />
            ))}
        </div>
    );
}

function SensorMeter({ value, min, max, optMin, optMax, color }: {
    value: number; min: number; max: number; optMin: number; optMax: number; color: string;
}) {
    const pct = ((value - min) / (max - min)) * 100;
    const optMinPct = ((optMin - min) / (max - min)) * 100;
    const optMaxPct = ((optMax - min) / (max - min)) * 100;
    const inRange = value >= optMin && value <= optMax;

    return (
        <div className="relative h-3 rounded-full bg-border/30 overflow-hidden my-2">
            {/* Optimal zone */}
            <div
                className="absolute top-0 h-full rounded-sm bg-green-500/20 border-x border-green-500/30"
                style={{ left: `${optMinPct}%`, width: `${optMaxPct - optMinPct}%` }}
            />
            {/* Value indicator */}
            <div
                className="absolute top-0 h-full w-1.5 rounded-full transition-all duration-700 shadow-lg"
                style={{ left: `calc(${pct}% - 3px)`, background: inRange ? '#22c55e' : color }}
            />
        </div>
    );
}

export default function Sensors() {
    const [values, setValues] = useState<Record<string, number>>(INITIAL_VALUES);
    const [lastRefresh, setLastRefresh] = useState(new Date());
    const [ticking, setTicking] = useState(true);

    useEffect(() => {
        if (!ticking) return;
        const id = setInterval(() => {
            setValues(prev => {
                const next = { ...prev };
                INITIAL_SENSORS.forEach(s => {
                    if (!s.online) return;
                    const range = s.max - s.min;
                    const jitter = (Math.random() - 0.5) * range * 0.05;
                    next[s.id] = Math.max(s.min, Math.min(s.max, prev[s.id] + jitter));
                });
                return next;
            });
            setLastRefresh(new Date());
        }, 2500);
        return () => clearInterval(id);
    }, [ticking]);

    const online = INITIAL_SENSORS.filter(s => s.online).length;

    return (
        <div className="min-h-screen bg-background">
            <Header />

            {/* Hero */}
            <section className="gradient-hero py-10 px-4">
                <div className="container">
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-primary-foreground text-sm mb-3">
                                <Activity className="w-4 h-4 animate-pulse" />
                                <span>IoT Sensor Network</span>
                            </div>
                            <h1 className="text-3xl font-display font-bold text-primary-foreground">Live Sensors</h1>
                            <p className="text-primary-foreground/70 mt-1">
                                {online} / {INITIAL_SENSORS.length} online · Last refresh: {lastRefresh.toLocaleTimeString()}
                            </p>
                        </div>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setTicking(t => !t)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all
                  ${ticking ? 'bg-red-500/20 text-red-100 hover:bg-red-500/30' : 'bg-green-500/20 text-green-100 hover:bg-green-500/30'}`}
                            >
                                <Activity className={`w-4 h-4 ${ticking ? 'animate-pulse' : ''}`} />
                                {ticking ? 'Pause Live Feed' : 'Resume Live Feed'}
                            </button>
                        </div>
                    </div>

                    {/* Summary */}
                    <div className="grid grid-cols-3 gap-4 mt-6">
                        <div className="bg-white/10 rounded-xl p-3">
                            <div className="text-2xl font-bold text-primary-foreground">{online}</div>
                            <div className="text-xs text-green-300 flex items-center gap-1"><Wifi className="w-3 h-3" /> Online</div>
                        </div>
                        <div className="bg-white/10 rounded-xl p-3">
                            <div className="text-2xl font-bold text-primary-foreground">{INITIAL_SENSORS.length - online}</div>
                            <div className="text-xs text-red-300 flex items-center gap-1"><WifiOff className="w-3 h-3" /> Offline</div>
                        </div>
                        <div className="bg-white/10 rounded-xl p-3">
                            <div className="text-2xl font-bold text-primary-foreground">{INITIAL_SENSORS.length}</div>
                            <div className="text-xs text-primary-foreground/70 flex items-center gap-1"><Signal className="w-3 h-3" /> Total Sensors</div>
                        </div>
                    </div>
                </div>
            </section>

            <main className="container py-8">
                <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5">
                    {INITIAL_SENSORS.map((sensor) => {
                        const val = values[sensor.id];
                        const inRange = val >= sensor.optMin && val <= sensor.optMax;
                        return (
                            <div
                                key={sensor.id}
                                className={`glass-card p-4 border transition-all duration-300
                  ${sensor.online ? 'border-border/50 hover:border-primary/20' : 'border-red-500/20 opacity-60'}`}
                            >
                                {/* Header */}
                                <div className="flex items-start justify-between mb-3">
                                    <div className="flex items-center gap-2">
                                        <div className={`p-2 rounded-lg`} style={{ background: `${sensor.color}20` }}>
                                            <span style={{ color: sensor.color }}>{sensor.icon}</span>
                                        </div>
                                        <div>
                                            <p className="text-xs font-medium">{sensor.name}</p>
                                            <p className="text-[10px] text-muted-foreground">{sensor.field}</p>
                                        </div>
                                    </div>
                                    <div className={`w-2 h-2 rounded-full mt-1 ${sensor.online ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
                                </div>

                                {/* Live Value */}
                                <div className="my-3">
                                    <div className="flex items-end gap-1">
                                        <span className={`text-3xl font-bold transition-all duration-500 ${inRange && sensor.online ? 'text-green-400' : sensor.online ? 'text-yellow-400' : 'text-muted-foreground'}`}>
                                            {sensor.online ? val.toFixed(1) : '--'}
                                        </span>
                                        <span className="text-sm text-muted-foreground mb-1">{sensor.unit}</span>
                                    </div>
                                    <p className="text-[10px] text-muted-foreground">
                                        Optimal: {sensor.optMin}–{sensor.optMax}{sensor.unit}
                                    </p>
                                    <SensorMeter value={val} min={sensor.min} max={sensor.max} optMin={sensor.optMin} optMax={sensor.optMax} color={sensor.color} />
                                </div>

                                {/* Footer */}
                                <div className="space-y-1.5 pt-2 border-t border-border/40">
                                    <BatteryBar level={sensor.battery} />
                                    <div className="flex items-center justify-between">
                                        <SignalDots strength={sensor.signal} />
                                        <span className="text-[10px] text-muted-foreground">{sensor.lastSeen}</span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </main>
        </div>
    );
}
