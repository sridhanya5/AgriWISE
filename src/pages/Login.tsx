import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sprout, Mail, Lock, Eye, EyeOff, ArrowRight, ShieldCheck, Cpu } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            navigate('/dashboard');
        }, 1200);
    };

    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-4 relative overflow-hidden">
            {/* Background Gradient to match Dashboard Hero */}
            <div className="absolute inset-0 gradient-hero opacity-10 blur-[100px] pointer-events-none" />

            <div className="max-w-[440px] w-full z-10 transition-all duration-500 animate-scale-in">
                {/* Branding matching the Header */}
                <div className="flex flex-col items-center mb-10 text-center">
                    <div className="p-3 rounded-2xl gradient-primary shadow-xl shadow-primary/20 mb-4 animate-float">
                        <Sprout className="w-10 h-10 text-primary-foreground" />
                    </div>
                    <div>
                        <h1 className="text-4xl font-display font-bold tracking-tight mb-1">AgriWise</h1>
                        <p className="text-sm text-muted-foreground uppercase tracking-[0.3em] font-medium">Precision Management</p>
                    </div>
                </div>

                {/* Login Form in a Dashboard-style Glass Card */}
                <div className="glass-card p-10 shadow-2xl border-border/40 relative group">
                    {/* Decorative corner element */}
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                        <Cpu className="w-20 h-20 text-primary" />
                    </div>

                    <div className="mb-8">
                        <h2 className="text-2xl font-bold font-display">System Access</h2>
                        <p className="text-sm text-muted-foreground mt-1 font-medium">Please enter your harvesting credentials.</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Enterprise Email</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="name@agriwise.com"
                                    className="w-full bg-muted/30 border border-border/50 rounded-xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all font-medium text-sm"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex items-center justify-between ml-1">
                                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Security Key</label>
                                <button type="button" className="text-[10px] font-black uppercase tracking-widest text-primary hover:underline">Reset?</button>
                            </div>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full bg-muted/30 border border-border/50 rounded-xl py-4 pl-12 pr-12 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all font-medium text-sm"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                                >
                                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 px-1">
                            <input type="checkbox" id="remember" className="accent-primary w-4 h-4 cursor-pointer" />
                            <label htmlFor="remember" className="text-xs text-muted-foreground font-medium cursor-pointer">Stay authorized on this terminal</label>
                        </div>

                        <Button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-7 rounded-xl bg-primary text-primary-foreground font-black uppercase tracking-[0.2em] text-xs shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all flex items-center justify-center gap-2 group"
                        >
                            {isLoading ? (
                                <div className="flex items-center gap-2 animate-pulse">
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    <span>Syncing...</span>
                                </div>
                            ) : (
                                <>
                                    <span>Access Dashboard</span>
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </Button>
                    </form>

                    <div className="mt-8 pt-6 border-t border-border/40 flex flex-col items-center gap-4">
                        <p className="text-xs text-muted-foreground font-medium">New plot registration?</p>
                        <button className="text-[10px] font-black uppercase tracking-widest py-2.5 px-6 rounded-lg border border-border/50 hover:bg-muted/50 transition-all">
                            Register Organization
                        </button>
                    </div>
                </div>

                {/* Secure Badge */}
                <div className="mt-8 flex items-center justify-center gap-2 text-muted-foreground opacity-60">
                    <ShieldCheck className="w-4 h-4" />
                    <span className="text-[10px] font-black uppercase tracking-widest">Enterprise-Grade Security Active</span>
                </div>
            </div>

            {/* Bottom Credits to match page theme */}
            <div className="absolute bottom-8 text-[10px] font-bold text-muted-foreground/40 uppercase tracking-widest">
                AgriWise Precision v2.4 · Secure Node Access
            </div>
        </div>
    );
}
