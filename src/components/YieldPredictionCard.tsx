import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PredictionResult } from "@/lib/decisionEngine";
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle, Activity } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface YieldPredictionProps {
    prediction: PredictionResult;
}

export function YieldPredictionCard({ prediction }: YieldPredictionProps) {
    const isHighYield = prediction.yield > 75;
    const isHighRisk = prediction.pestRisk > 50;

    return (
        <div className="glass-card p-6 border-l-4 border-l-primary/50 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Activity className="w-24 h-24" />
            </div>

            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                        <BrainCircuitIcon className="w-5 h-5" />
                    </div>
                    <div>
                        <h3 className="font-semibold text-lg">AI Yield Forecast</h3>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                            Model Confidence: <span className="text-primary font-medium">{prediction.confidence}%</span>
                        </p>
                    </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-medium border ${prediction.trend === 'increasing' ? 'bg-green-500/10 text-green-500 border-green-500/20' :
                        prediction.trend === 'decreasing' ? 'bg-red-500/10 text-red-500 border-red-500/20' :
                            'bg-yellow-500/10 text-yellow-500 border-yellow-500/20'
                    }`}>
                    {prediction.trend === 'increasing' && <TrendingUp className="w-3 h-3 inline mr-1" />}
                    {prediction.trend === 'decreasing' && <TrendingDown className="w-3 h-3 inline mr-1" />}
                    {prediction.trend === 'stable' && <Activity className="w-3 h-3 inline mr-1" />}
                    {prediction.trend.charAt(0).toUpperCase() + prediction.trend.slice(1)} Trend
                </div>
            </div>

            <div className="grid grid-cols-2 gap-8">
                <div className="space-y-2">
                    <span className="text-sm text-muted-foreground">Predicted Crop Yield</span>
                    <div className="flex items-end gap-2">
                        <span className={`text-4xl font-bold ${isHighYield ? 'text-green-500' : 'text-yellow-500'}`}>
                            {prediction.yield}%
                        </span>
                        <span className="text-sm text-muted-foreground mb-1">potential</span>
                    </div>
                    <Progress value={prediction.yield} className="h-2" />
                </div>

                <div className="space-y-4">
                    <div className="bg-background/50 rounded-lg p-3 border border-border/50">
                        <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-medium text-muted-foreground">Pest Risk Analysis</span>
                            {isHighRisk ?
                                <AlertTriangle className="w-4 h-4 text-destructive" /> :
                                <CheckCircle className="w-4 h-4 text-green-500" />
                            }
                        </div>
                        <div className="flex items-center justify-between">
                            <span className={`text-xl font-bold ${isHighRisk ? 'text-destructive' : 'text-green-500'}`}>
                                {prediction.pestRisk}%
                            </span>
                            <span className="text-xs text-muted-foreground">probability</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function BrainCircuitIcon(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
            <path d="M9 13a4.5 4.5 0 0 0 3-4" />
            <path d="M6.003 5.125A3 3 0 0 0 6.401 6.5" />
            <path d="M3.477 10.896a4 4 0 0 1 .585-.396" />
            <path d="M6 18a4 4 0 0 1-1.967-.516" />
            <path d="M12 13h4" />
            <path d="M12 18h6a2 2 0 0 1 2 2v1" />
            <path d="M12 8h8" />
            <path d="M16 8V5a2 2 0 0 1 2-2" />
            <path d="M16 13v4a2 2 0 0 0 2 2h4" />
        </svg>
    )
}
