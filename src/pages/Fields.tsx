import { Header } from '@/components/Header';
import { useState } from 'react';
import { MapPin, Droplets, Thermometer, Sprout, Plus, Trash2, TrendingUp, AlertTriangle, CheckCircle2, X, Moon, Sun } from 'lucide-react';
import { CROP_DATABASE } from '@/lib/cropPredictionModel';

interface Field {
    id: number;
    name: string;
    area: string;
    crop: string;
    emoji: string;
    soilMoisture: number;
    temperature: number;
    health: 'excellent' | 'good' | 'fair' | 'poor';
    status: string;
    lastUpdated: string;
    location: string;
    irrigated: boolean;
}

const INITIAL_FIELDS: Field[] = [
    {
        id: 1, name: 'North Field', area: '12.4 ha', crop: 'Wheat', emoji: '🌾',
        soilMoisture: 52, temperature: 23, health: 'excellent', status: 'Growing',
        lastUpdated: '2 min ago', location: 'Plot A-1, Sector 4', irrigated: true,
    },
    {
        id: 2, name: 'South Paddock', area: '8.7 ha', crop: 'Maize', emoji: '🌽',
        soilMoisture: 38, temperature: 27, health: 'good', status: 'Needs Water',
        lastUpdated: '5 min ago', location: 'Plot B-2, Sector 2', irrigated: false,
    },
    {
        id: 3, name: 'East Section', area: '15.2 ha', crop: 'Rice', emoji: '🍚',
        soilMoisture: 78, temperature: 30, health: 'good', status: 'Flooded Pad',
        lastUpdated: '1 min ago', location: 'Plot C-3, Sector 1', irrigated: true,
    },
    {
        id: 4, name: 'West Block', area: '6.1 ha', crop: 'Tomato', emoji: '🍅',
        soilMoisture: 18, temperature: 26, health: 'poor', status: 'Critical — Low Moisture',
        lastUpdated: '8 min ago', location: 'Plot D-4, Sector 3', irrigated: false,
    },
    {
        id: 5, name: 'Central Garden', area: '3.5 ha', crop: 'Potato', emoji: '🥔',
        soilMoisture: 60, temperature: 18, health: 'excellent', status: 'Thriving',
        lastUpdated: '3 min ago', location: 'Plot E-5, Sector 5', irrigated: true,
    },
    {
        id: 6, name: 'Riverside Lot', area: '20.0 ha', crop: 'Sugarcane', emoji: '🎋',
        soilMoisture: 72, temperature: 33, health: 'fair', status: 'Heat Advisory',
        lastUpdated: '10 min ago', location: 'Plot F-6, Sector 7', irrigated: true,
    },
];

const HEALTH_STYLES: Record<string, string> = {
    excellent: 'bg-green-500/15 text-green-400 border-green-500/30',
    good: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
    fair: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30',
    poor: 'bg-red-500/15 text-red-400 border-red-500/30',
};

const HEALTH_ICON: Record<string, JSX.Element> = {
    excellent: <CheckCircle2 className="w-4 h-4 text-green-500" />,
    good: <CheckCircle2 className="w-4 h-4 text-blue-500" />,
    fair: <AlertTriangle className="w-4 h-4 text-yellow-500" />,
    poor: <AlertTriangle className="w-4 h-4 text-red-500" />,
};

function MiniBar({ value, color }: { value: number; color: string }) {
    return (
        <div className="h-1.5 w-full rounded-full bg-border/40 overflow-hidden">
            <div className={`h-full rounded-full transition-all duration-700 ${color}`} style={{ width: `${value}%` }} />
        </div>
    );
}

export default function Fields() {
    const [fields, setFields] = useState<Field[]>(INITIAL_FIELDS);
    const [filter, setFilter] = useState<'all' | 'excellent' | 'good' | 'fair' | 'poor'>('all');
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [selectedFieldId, setSelectedFieldId] = useState<number | null>(null);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    const [newName, setNewName] = useState('');
    const [newCrop, setNewCrop] = useState('Wheat');

    const selectedField = fields.find(f => f.id === selectedFieldId);

    const handleAddField = (e: React.FormEvent) => {
        e.preventDefault();
        const id = fields.length > 0 ? Math.max(...fields.map(f => f.id)) + 1 : 1;
        const cropInfo = CROP_DATABASE.find(c => c.name === newCrop) || CROP_DATABASE[0];

        const newField: Field = {
            id,
            name: newName || `Plot #${id}`,
            area: `${(Math.random() * 8 + 2).toFixed(1)} ha`,
            crop: newCrop,
            emoji: cropInfo.emoji,
            soilMoisture: Math.round(Math.random() * 40 + 30),
            temperature: Math.round(Math.random() * 10 + 20),
            health: 'good',
            status: 'Monitoring started',
            lastUpdated: 'Just now',
            location: `Plot G-${id}, Sector ${Math.floor(Math.random() * 8) + 1}`,
            irrigated: Math.random() > 0.5,
        };
        setFields([newField, ...fields]);
        setIsAddModalOpen(false);
        setNewName('');
    };

    const handleRemoveField = (id: number) => {
        setFields(fields.filter(f => f.id !== id));
        if (selectedFieldId === id) setSelectedFieldId(null);
    };

    const filtered = filter === 'all' ? fields : fields.filter(f => f.health === filter);

    const counts = {
        excellent: fields.filter(f => f.health === 'excellent').length,
        good: fields.filter(f => f.health === 'good').length,
        fair: fields.filter(f => f.health === 'fair').length,
        poor: fields.filter(f => f.health === 'poor').length,
    };

    return (
        <div className="min-h-screen bg-background text-foreground">
            <Header />

            <section className="gradient-hero py-10 px-4 shrink-0">
                <div className="container">
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-primary-foreground text-sm mb-3">
                                <MapPin className="w-4 h-4" />
                                <span>Field Management</span>
                            </div>
                            <h1 className="text-3xl font-display font-bold text-primary-foreground">My Fields</h1>
                            <p className="text-primary-foreground/70 mt-1">{fields.length} fields monitored · Total {fields.reduce((s, f) => s + parseFloat(f.area), 0).toFixed(1)} ha</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="bg-white/10 p-1 rounded-xl flex gap-1 mr-2">
                                <button
                                    onClick={() => setViewMode('grid')}
                                    className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-tighter transition-all ${viewMode === 'grid' ? 'bg-white text-primary shadow-lg' : 'text-white/70 hover:text-white'}`}
                                >
                                    Grid
                                </button>
                                <button
                                    onClick={() => setViewMode('list')}
                                    className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-tighter transition-all ${viewMode === 'list' ? 'bg-white text-primary shadow-lg' : 'text-white/70 hover:text-white'}`}
                                >
                                    List
                                </button>
                            </div>
                            <button
                                onClick={() => setIsAddModalOpen(true)}
                                className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/20 text-primary-foreground hover:bg-white/30 transition-all text-sm font-medium"
                            >
                                <Plus className="w-4 h-4" />
                                Add Field
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
                        {(['excellent', 'good', 'fair', 'poor'] as const).map(h => (
                            <button
                                key={h}
                                onClick={() => setFilter(filter === h ? 'all' : h)}
                                className={`rounded-xl p-3 text-left border transition-all ${filter === h ? 'border-primary shadow-lg bg-white/20' : 'border-white/10 bg-white/10 hover:bg-white/15'}`}
                            >
                                <div className="text-2xl font-bold text-primary-foreground">{counts[h]}</div>
                                <div className="text-xs text-primary-foreground/70 capitalize font-medium">{h} health</div>
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            <main className="container py-8 flex-1 overflow-auto">
                {viewMode === 'grid' ? (
                    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 animate-fade-in">
                        {filtered.map((field) => (
                            <div key={field.id} className="glass-card p-5 group flex flex-col border hover:border-primary/30 transition-all duration-300 shadow-sm hover:shadow-xl">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="text-4xl">{field.emoji}</div>
                                        <div>
                                            <h3 className="font-bold text-lg">{field.name}</h3>
                                            <p className="text-xs text-muted-foreground flex items-center gap-1 font-medium"><MapPin className="w-3 h-3" /> {field.location}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md border ${HEALTH_STYLES[field.health]}`}>{field.health}</span>
                                        <button onClick={() => handleRemoveField(field.id)} className="p-1.5 rounded-lg text-muted-foreground hover:bg-red-500/10 hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
                                    </div>
                                </div>
                                <div className="mb-4 flex items-center gap-2 p-2.5 rounded-xl bg-primary/5 border border-primary/10">
                                    <TrendingUp className="w-4 h-4 text-primary" />
                                    <div className="flex-1">
                                        <div className="flex justify-between items-center mb-1">
                                            <span className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">Health Index</span>
                                            <span className="text-[10px] font-black text-primary">{field.health === 'excellent' ? '96%' : field.health === 'good' ? '82%' : field.health === 'fair' ? '64%' : '38%'}</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-primary/10 rounded-full overflow-hidden">
                                            <div className="h-full bg-primary transition-all duration-1000" style={{ width: field.health === 'excellent' ? '96%' : field.health === 'good' ? '82%' : field.health === 'fair' ? '64%' : '38%' }} />
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-2 mb-4 flex-wrap">
                                    <span className="text-[10px] px-2 py-1 rounded-lg bg-muted/50 border font-bold">🌿 {field.crop}</span>
                                    <span className="text-[10px] px-2 py-1 rounded-lg bg-muted/50 border font-bold">📐 {field.area}</span>
                                    {field.irrigated && <span className="text-[10px] px-2 py-1 rounded-lg bg-blue-500/10 text-blue-500 border border-blue-500/20 font-bold">💧 Irrigated</span>}
                                </div>
                                <div className="space-y-3 flex-1">
                                    <div className="flex justify-between text-xs font-bold mb-1">
                                        <span className="text-muted-foreground">Moisture</span>
                                        <span className="text-foreground">{field.soilMoisture}%</span>
                                    </div>
                                    <MiniBar value={field.soilMoisture} color={field.soilMoisture < 30 ? 'bg-red-500' : field.soilMoisture < 45 ? 'bg-yellow-500' : 'bg-green-500'} />
                                </div>
                                <div className="mt-5 pt-3 border-t flex justify-between items-center">
                                    <div className="text-[10px] font-bold text-muted-foreground">{field.status} · {field.lastUpdated}</div>
                                    <button onClick={() => setSelectedFieldId(field.id)} className="text-[10px] font-black uppercase text-primary tracking-widest hover:underline">Details →</button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="glass-card overflow-hidden animate-fade-in border shadow-xl">
                        <table className="w-full">
                            <thead className="bg-muted/50 border-b">
                                <tr>
                                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Plot / Location</th>
                                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Crop Type</th>
                                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground text-center">Moisture Level</th>
                                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground text-center">Condition</th>
                                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {filtered.map(field => (
                                    <tr key={field.id} className="hover:bg-muted/30 transition-all group">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-4">
                                                <span className="text-3xl">{field.emoji}</span>
                                                <div>
                                                    <p className="font-bold text-sm tracking-tight">{field.name}</p>
                                                    <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-tighter">{field.location}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="text-[10px] font-black px-2.5 py-1 bg-primary/10 text-primary border border-primary/20 rounded-lg uppercase tracking-widest">{field.crop}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col items-center gap-1.5">
                                                <span className="text-xs font-black">{field.soilMoisture}%</span>
                                                <div className="w-24 h-1.5 bg-muted rounded-full overflow-hidden">
                                                    <div className="h-full bg-primary" style={{ width: `${field.soilMoisture}%` }} />
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={`text-[10px] font-black px-3 py-1 rounded-full border shadow-sm uppercase ${HEALTH_STYLES[field.health]}`}>{field.health}</span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button onClick={() => setSelectedFieldId(field.id)} className="p-2.5 rounded-xl hover:bg-primary/10 text-primary transition-all border border-transparent hover:border-primary/20"><TrendingUp className="w-5 h-5" /></button>
                                                <button onClick={() => handleRemoveField(field.id)} className="p-2.5 rounded-xl hover:bg-red-500/10 text-red-500 transition-all border border-transparent hover:border-red-500/20"><Trash2 className="w-5 h-5" /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {selectedField && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-fade-in">
                        <div className="glass-card max-w-lg w-full p-8 relative shadow-2xl border-primary/20 scale-100 animate-scale-in">
                            <button onClick={() => setSelectedFieldId(null)} className="absolute top-4 right-4 p-2 hover:bg-muted rounded-full transition-colors"><X className="w-5 h-5" /></button>
                            <div className="flex items-center gap-6 mb-8">
                                <div className="text-6xl p-5 bg-primary/10 rounded-2xl shadow-inner">{selectedField.emoji}</div>
                                <div>
                                    <h2 className="text-3xl font-bold font-display tracking-tight text-gradient">{selectedField.name}</h2>
                                    <p className="text-muted-foreground font-bold text-sm tracking-widest uppercase">{selectedField.location} · {selectedField.area}</p>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4 mb-8">
                                <div className="p-5 rounded-2xl bg-muted/40 border border-border/50 shadow-sm">
                                    <p className="text-[10px] uppercase font-black text-muted-foreground mb-2 tracking-widest">Soil pH</p>
                                    <div className="flex items-center justify-between font-black text-lg"><span>6.8</span><span className="text-primary tracking-tighter">Optimal</span></div>
                                    <div className="h-1.5 w-full bg-border/40 rounded-full mt-3 overflow-hidden"><div className="h-full bg-green-500 w-[70%]" /></div>
                                </div>
                                <div className="p-5 rounded-2xl bg-muted/40 border border-border/50 shadow-sm">
                                    <p className="text-[10px] uppercase font-black text-muted-foreground mb-2 tracking-widest">Nitrogen (N)</p>
                                    <div className="flex items-center justify-between font-black text-lg"><span>42 <span className="text-[10px]">mg/kg</span></span><span className="text-orange-400 tracking-tighter">Low</span></div>
                                    <div className="h-1.5 w-full bg-border/40 rounded-full mt-3 overflow-hidden"><div className="h-full bg-orange-400 w-[40%]" /></div>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-4 rounded-2xl bg-background/50 border hover:border-primary/30 transition-all group">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 rounded-xl bg-red-400/10 text-red-500"><AlertTriangle className="w-6 h-6" /></div>
                                        <div><p className="text-md font-black tracking-tight">Pest Pressure</p><p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">Aphid detected · Level 2</p></div>
                                    </div>
                                    <span className="text-[10px] font-black px-3 py-1 bg-yellow-400/10 text-yellow-500 rounded-lg border border-yellow-500/20 uppercase tracking-widest">Moderate</span>
                                </div>
                                <div className="flex items-center justify-between p-4 rounded-2xl bg-background/50 border hover:border-primary/30 transition-all group">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 rounded-xl bg-green-400/10 text-green-500"><TrendingUp className="w-6 h-6" /></div>
                                        <div><p className="text-md font-black tracking-tight">Growth Rate</p><p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">Biomass increase detected</p></div>
                                    </div>
                                    <span className="text-[10px] font-black px-3 py-1 bg-green-400/10 text-green-500 rounded-lg border border-green-500/20 uppercase tracking-widest">+12% / wk</span>
                                </div>
                            </div>
                            <button onClick={() => setSelectedFieldId(null)} className="w-full mt-8 py-4 bg-primary text-primary-foreground font-black uppercase tracking-[0.2em] rounded-2xl hover:bg-primary/90 transition-all shadow-xl shadow-primary/30">Close Dataset</button>
                        </div>
                    </div>
                )}

                {isAddModalOpen && (
                    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-background/90 backdrop-blur-md animate-fade-in">
                        <div className="glass-card max-w-sm w-full p-8 shadow-2xl scale-100 animate-scale-in border-primary/20">
                            <div className="flex items-center justify-between mb-8">
                                <h2 className="text-xl font-black uppercase tracking-widest text-gradient">Register Plot</h2>
                                <button onClick={() => setIsAddModalOpen(false)} className="p-2 rounded-full hover:bg-muted transition-colors"><X className="w-5 h-5" /></button>
                            </div>
                            <form onSubmit={handleAddField} className="space-y-6">
                                <div>
                                    <label className="text-[10px] font-black text-muted-foreground uppercase mb-2 block tracking-[0.15em]">Plot Identifier</label>
                                    <input type="text" required autoFocus value={newName} onChange={e => setNewName(e.target.value)} placeholder="e.g. South Ridge" className="w-full bg-muted/50 border border-border/50 rounded-2xl px-5 py-3.5 outline-none focus:ring-2 focus:ring-primary/40 transition-all font-bold placeholder:font-medium placeholder:text-muted-foreground/50" />
                                </div>
                                <div>
                                    <label className="text-[10px] font-black text-muted-foreground uppercase mb-2 block tracking-[0.15em]">Primary Crop</label>
                                    <select value={newCrop} onChange={e => setNewCrop(e.target.value)} className="w-full bg-muted/50 border border-border/50 rounded-2xl px-5 py-3.5 outline-none focus:ring-2 focus:ring-primary/40 transition-all appearance-none cursor-pointer font-black uppercase tracking-widest">
                                        {CROP_DATABASE.map(crop => (<option key={crop.name} value={crop.name}>{crop.emoji} {crop.name}</option>))}
                                    </select>
                                </div>
                                <div className="pt-4 flex gap-3">
                                    <button type="button" onClick={() => setIsAddModalOpen(false)} className="flex-1 py-4 px-4 rounded-2xl border border-border/50 font-black uppercase tracking-widest text-[10px] hover:bg-muted transition-all">Cancel</button>
                                    <button type="submit" className="flex-1 py-4 px-4 rounded-2xl bg-primary text-primary-foreground font-black uppercase tracking-widest text-[10px] hover:bg-primary/90 transition-all shadow-xl shadow-primary/30">Register</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
