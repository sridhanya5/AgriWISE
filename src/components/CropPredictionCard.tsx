import { useState } from 'react';
import { CropPredictionResult, CropPrediction, getLimitingFactors } from '@/lib/cropPredictionModel';
import {
    Sprout, ChevronDown, ChevronUp, Cpu, Clock, Star, Droplets,
    Thermometer, Wind, CloudRain, Sun, AlertTriangle, CheckCircle2, XCircle
} from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface CropPredictionCardProps {
    result: CropPredictionResult;
}

const CATEGORY_COLORS: Record<string, string> = {
    grain: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    vegetable: 'bg-green-500/15 text-green-400 border-green-500/30',
    fruit: 'bg-pink-500/15 text-pink-400 border-pink-500/30',
    legume: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
    'cash-crop': 'bg-blue-500/15 text-blue-400 border-blue-500/30',
};

const WATER_LABELS: Record<string, string> = {
    low: '💧 Low',
    medium: '💧💧 Moderate',
    high: '💧💧💧 High',
};

const STATUS_ICONS = {
    optimal: <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />,
    warning: <AlertTriangle className="w-3.5 h-3.5 text-yellow-500" />,
    poor: <XCircle className="w-3.5 h-3.5 text-red-500" />,
};

const FEATURE_ICONS: Record<string, React.ReactNode> = {
    'Soil Moisture': <Droplets className="w-3.5 h-3.5" />,
    'Temperature': <Thermometer className="w-3.5 h-3.5" />,
    'Humidity': <Wind className="w-3.5 h-3.5" />,
    'Rainfall': <CloudRain className="w-3.5 h-3.5" />,
    'Sunlight': <Sun className="w-3.5 h-3.5" />,
};

function FeatureBar({ feature }: { feature: CropPrediction['featureBreakdown'][0] }) {
    const bar =
        feature.status === 'optimal' ? 'bg-green-500' :
            feature.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500';

    return (
        <div className="flex items-center gap-2 text-xs">
            <span className="text-muted-foreground flex items-center gap-1 w-28 shrink-0">
                {FEATURE_ICONS[feature.feature]}
                {feature.feature}
            </span>
            <div className="flex-1 h-1.5 rounded-full bg-border/50 overflow-hidden">
                <div
                    className={`h-full rounded-full transition-all duration-700 ${bar}`}
                    style={{ width: `${feature.score}%` }}
                />
            </div>
            <span className="w-8 text-right text-muted-foreground">{Math.round(feature.score)}%</span>
            <span className="w-6">{STATUS_ICONS[feature.status]}</span>
        </div>
    );
}

function CropCard({ prediction, isSelected, onClick }: {
    prediction: CropPrediction;
    isSelected: boolean;
    onClick: () => void;
}) {
    const { crop, suitabilityScore, rank } = prediction;
    const isBest = rank === 1;
    const limiters = getLimitingFactors(prediction);

    return (
        <button
            onClick={onClick}
            className={`w-full text-left rounded-xl border transition-all duration-300 overflow-hidden
        ${isSelected
                    ? 'border-primary/60 bg-primary/5 shadow-lg shadow-primary/10'
                    : 'border-border/50 bg-background/30 hover:border-primary/30 hover:bg-background/50'
                }
      `}
        >
            {/* Header row */}
            <div className="flex items-center gap-3 p-3">
                {/* Rank badge */}
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0
          ${isBest ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                    {isBest ? <Star className="w-3.5 h-3.5" /> : rank}
                </div>

                {/* Emoji + Name */}
                <span className="text-2xl">{crop.emoji}</span>
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-sm">{crop.name}</span>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded border ${CATEGORY_COLORS[crop.category]}`}>
                            {crop.category}
                        </span>
                    </div>
                    <p className="text-xs text-muted-foreground truncate">{crop.season}</p>
                </div>

                {/* Score */}
                <div className="text-right shrink-0">
                    <div className={`text-lg font-bold ${suitabilityScore >= 75 ? 'text-green-500' : suitabilityScore >= 50 ? 'text-yellow-500' : 'text-red-500'}`}>
                        {suitabilityScore}%
                    </div>
                    <div className="text-[10px] text-muted-foreground">match</div>
                </div>

                <div className="text-muted-foreground">
                    {isSelected ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </div>
            </div>

            {/* Score bar */}
            <div className="px-3 pb-2">
                <Progress value={suitabilityScore} className="h-1" />
            </div>

            {/* Expanded detail */}
            {isSelected && (
                <div className="border-t border-border/40 p-3 space-y-3 animate-fade-in">
                    {/* Description */}
                    <p className="text-xs text-muted-foreground">{crop.description}</p>

                    {/* Meta chips */}
                    <div className="flex flex-wrap gap-2 text-xs">
                        <span className="px-2 py-0.5 rounded-full bg-muted/60 border border-border/50">
                            🗓 {crop.growthDays} days to harvest
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-muted/60 border border-border/50">
                            {WATER_LABELS[crop.waterNeed]}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-muted/60 border border-border/50">
                            🤖 {prediction.confidence}% confidence
                        </span>
                    </div>

                    {/* Feature breakdown */}
                    <div className="space-y-1.5">
                        <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">Feature Analysis</p>
                        {prediction.featureBreakdown.map((f) => (
                            <FeatureBar key={f.feature} feature={f} />
                        ))}
                    </div>

                    {/* Limiting factors */}
                    {limiters.length > 0 && (
                        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-2 text-xs text-yellow-400">
                            <span className="font-medium">⚠ Limiting factors:</span>{' '}
                            {limiters.join(', ')} — adjust these to improve suitability.
                        </div>
                    )}
                </div>
            )}
        </button>
    );
}

export function CropPredictionCard({ result }: CropPredictionCardProps) {
    const [expandedIndex, setExpandedIndex] = useState<number>(0);

    const toggle = (i: number) => setExpandedIndex(prev => prev === i ? -1 : i);

    const best = result.bestCrop;

    return (
        <div className="glass-card p-6 border-l-4 border-l-green-500/60 relative overflow-hidden">
            {/* Background watermark */}
            <div className="absolute top-0 right-0 p-6 opacity-[0.04]">
                <Sprout className="w-32 h-32" />
            </div>

            {/* Header */}
            <div className="flex items-start justify-between mb-5">
                <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-green-500/15 text-green-500">
                        <Sprout className="w-5 h-5" />
                    </div>
                    <div>
                        <h3 className="font-semibold text-lg leading-tight">Crop Prediction ML</h3>
                        <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-0.5">
                            <Cpu className="w-3 h-3" />
                            {result.modelVersion}
                            <span className="text-border">·</span>
                            <Clock className="w-3 h-3" />
                            {result.inferenceMs}ms inference
                        </p>
                    </div>
                </div>

                {/* Best crop badge */}
                <div className="text-right">
                    <div className="text-3xl mb-0.5">{best.crop.emoji}</div>
                    <div className="text-xs font-medium text-green-400">{best.crop.name}</div>
                    <div className="text-[10px] text-muted-foreground">Best match</div>
                </div>
            </div>

            {/* Best crop highlight bar */}
            <div className="mb-5 p-4 rounded-xl bg-gradient-to-r from-green-500/10 to-emerald-500/5 border border-green-500/20">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-green-400 flex items-center gap-1.5">
                        <Star className="w-4 h-4 fill-green-400" />
                        Top Recommendation: {best.crop.emoji} {best.crop.name}
                    </span>
                    <span className="text-2xl font-bold text-green-400">{best.suitabilityScore}%</span>
                </div>
                <Progress value={best.suitabilityScore} className="h-2 mb-2" />
                <p className="text-xs text-muted-foreground">{best.crop.description}</p>
            </div>

            {/* Rankings */}
            <div className="space-y-2">
                <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium mb-3">
                    All Recommendations — Ranked by Suitability
                </p>
                {result.topPredictions.map((prediction, i) => (
                    <CropCard
                        key={prediction.crop.name}
                        prediction={prediction}
                        isSelected={expandedIndex === i}
                        onClick={() => toggle(i)}
                    />
                ))}
            </div>
        </div>
    );
}
