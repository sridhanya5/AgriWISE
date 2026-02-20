import { Sprout, Settings, Bell, User, LayoutDashboard, Map, BarChart3, Radio, Sun, Moon, LogOut, Shield, Globe, Check, AlertTriangle, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate, NavLink } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';

const NAV_LINKS = [
  { to: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
  { to: '/fields', label: 'Fields', icon: <Map className="w-4 h-4" /> },
  { to: '/analytics', label: 'Analytics', icon: <BarChart3 className="w-4 h-4" /> },
  { to: '/sensors', label: 'Sensors', icon: <Radio className="w-4 h-4" /> },
];

const NOTIFICATIONS = [
  { id: 1, type: 'warning', title: 'Low Moisture', message: 'West Block moisture dropped to 18%', time: '8 min ago' },
  { id: 2, type: 'info', title: 'AI Report Ready', message: 'Weekly yield forecast is now available.', time: '2 hours ago' },
  { id: 3, type: 'success', title: 'Irrigation Complete', message: 'Central Garden successfully watered.', time: '5 hours ago' },
];

export function Header() {
  const [activeOverlay, setActiveOverlay] = useState<'notifications' | 'settings' | 'user' | null>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Close overlay on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (overlayRef.current && !overlayRef.current.contains(event.target as Node)) {
        setActiveOverlay(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleOverlay = (type: 'notifications' | 'settings' | 'user') => {
    setActiveOverlay(activeOverlay === type ? null : type);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl gradient-primary">
            <Sprout className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-display font-bold tracking-tight">AgriWise</h1>
            <p className="text-xs text-muted-foreground">AI-Powered Precision Agriculture</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(({ to, label, icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/dashboard'}
              className={({ isActive }) =>
                `flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200
                 ${isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                }`
              }
            >
              {icon}
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 relative">
          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              const isDark = document.documentElement.classList.toggle('dark');
              localStorage.setItem('theme', isDark ? 'dark' : 'light');
            }}
            title="Toggle Theme"
          >
            <div className="relative w-5 h-5 flex items-center justify-center">
              <Sun className="w-5 h-5 text-warning scale-100 dark:scale-0 transition-all duration-300 absolute" />
              <Moon className="w-5 h-5 text-primary scale-0 dark:scale-100 transition-all duration-300 absolute" />
            </div>
          </Button>

          {/* Notifications */}
          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              className={`relative ${activeOverlay === 'notifications' ? 'bg-muted' : ''}`}
              onClick={() => toggleOverlay('notifications')}
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-background" />
            </Button>
            {activeOverlay === 'notifications' && (
              <div ref={overlayRef} className="absolute right-0 mt-2 w-80 glass-card p-4 shadow-2xl animate-scale-in origin-top-right border-primary/20 z-[60]">
                <h3 className="text-sm font-black uppercase tracking-widest mb-4">Notifications</h3>
                <div className="space-y-3">
                  {NOTIFICATIONS.map(n => (
                    <div key={n.id} className="flex gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer border border-transparent hover:border-border/50">
                      <div className={`p-2 rounded-lg shrink-0 ${n.type === 'warning' ? 'bg-red-500/10 text-red-500' : n.type === 'success' ? 'bg-green-500/10 text-green-500' : 'bg-blue-500/10 text-blue-500'}`}>
                        {n.type === 'warning' ? <AlertTriangle className="w-4 h-4" /> : n.type === 'success' ? <Check className="w-4 h-4" /> : <Info className="w-4 h-4" />}
                      </div>
                      <div>
                        <p className="text-xs font-bold leading-tight">{n.title}</p>
                        <p className="text-[10px] text-muted-foreground mt-0.5">{n.message}</p>
                        <p className="text-[9px] font-medium text-muted-foreground/60 mt-1 uppercase">{n.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-4 py-2 text-[10px] font-black uppercase tracking-widest text-primary hover:underline">View All Notifications</button>
              </div>
            )}
          </div>

          {/* Settings */}
          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              className={activeOverlay === 'settings' ? 'bg-muted' : ''}
              onClick={() => toggleOverlay('settings')}
            >
              <Settings className="w-5 h-5" />
            </Button>
            {activeOverlay === 'settings' && (
              <div ref={overlayRef} className="absolute right-0 mt-2 w-64 glass-card p-4 shadow-2xl animate-scale-in origin-top-right border-primary/20 z-[60]">
                <h3 className="text-sm font-black uppercase tracking-widest mb-4">Quick Settings</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold">Units</p>
                      <p className="text-[10px] text-muted-foreground">Metric (Metric, °C)</p>
                    </div>
                    <Button variant="outline" size="sm" className="h-7 text-[10px] font-bold px-3">Change</Button>
                  </div>
                  <div className="flex items-center justify-between border-t border-border/40 pt-4">
                    <div>
                      <p className="text-xs font-bold">Safe Mode</p>
                      <p className="text-[10px] text-muted-foreground">Limit high-res telemetry</p>
                    </div>
                    <div className="w-8 h-4 bg-primary rounded-full relative cursor-pointer"><div className="absolute right-1 top-1 w-2 h-2 bg-white rounded-full" /></div>
                  </div>
                  <div className="flex items-center justify-between border-t border-border/40 pt-4">
                    <p className="text-xs font-bold">Language</p>
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-muted-foreground">
                      <Globe className="w-3 h-3" /> English
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* User Profile */}
          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              className={`ml-2 ${activeOverlay === 'user' ? 'bg-muted' : ''}`}
              onClick={() => toggleOverlay('user')}
            >
              <User className="w-5 h-5" />
            </Button>
            {activeOverlay === 'user' && (
              <div ref={overlayRef} className="absolute right-0 mt-2 w-64 glass-card p-0 shadow-2xl animate-scale-in origin-top-right border-primary/20 overflow-hidden z-[60]">
                <div className="p-4 bg-primary text-primary-foreground">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-lg font-bold">SJ</div>
                    <div>
                      <p className="text-xs font-bold">Sridhar J.</p>
                      <p className="text-[10px] opacity-80">Farmer / Admin</p>
                    </div>
                  </div>
                </div>
                <div className="p-2">
                  <button className="w-full flex items-center gap-3 p-2.5 rounded-lg hover:bg-muted text-xs font-bold transition-all">
                    <User className="w-4 h-4 text-primary" /> My Profile
                  </button>
                  <button className="w-full flex items-center gap-3 p-2.5 rounded-lg hover:bg-muted text-xs font-bold transition-all">
                    <Shield className="w-4 h-4 text-primary" /> Security
                  </button>
                  <div className="h-px bg-border/40 my-2" />
                  <button
                    onClick={() => navigate('/')}
                    className="w-full flex items-center gap-3 p-2.5 rounded-lg hover:bg-red-500/10 text-red-500 text-xs font-bold transition-all"
                  >
                    <LogOut className="w-4 h-4" /> Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
