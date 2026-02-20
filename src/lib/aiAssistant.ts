import { AgriculturalData, analyzeConditions } from './decisionEngine';
import { predictCrops, CROP_DATABASE } from './cropPredictionModel';

export interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

/**
 * Intelligent Response Engine
 * Simulates a RAG-based LLM by using the current farm state as context.
 */
export async function getAssistantResponse(
    userQuery: string,
    currentData: AgriculturalData
): Promise<string> {
    const query = userQuery.toLowerCase();
    const analysis = analyzeConditions(currentData);
    const cropPredictions = predictCrops(currentData);
    const bestCrop = cropPredictions.topPredictions[0];

    // 1. Greet / Identity
    if (query.includes('who are you') || query.includes('what can you do')) {
        return "I am AgriWise AI, your personal agronomist. I monitor your farm's real-time data, predict crop yields, and provide intelligent irrigation and pest control advice. Ask me about your soil moisture, temperature, or what crops to plant!";
    }

    // 2. Intent: Current Status
    if (query.includes('status') || query.includes('how is the farm') || query.includes('report')) {
        return `Currently, the farm's health score is ${analysis.cropCondition.score}%. ` +
            `Soil moisture is at ${currentData.soilMoisture}%, and temperature is ${currentData.temperature}°C. ` +
            `${analysis.irrigationRequired ? "I recommend starting irrigation soon." : "Your irrigation levels are currently optimal."}`;
    }

    // 3. Intent: Crop Advice
    if (query.includes('what should i plant') || query.includes('crop') || query.includes('recommendation')) {
        return `Based on my ML model, your most suitable crop is ${bestCrop.crop.name} with a suitability score of ${bestCrop.suitabilityScore}%. ` +
            `The current conditions (${currentData.temperature}°C and ${currentData.soilMoisture}% moisture) are ${bestCrop.suitabilityScore > 80 ? 'excellent' : 'fair'} for it. ` +
            `Other options include ${cropPredictions.topPredictions[1]?.crop.name} and ${cropPredictions.topPredictions[2]?.crop.name}.`;
    }

    // 4. Intent: Moisture / Water
    if (query.includes('water') || query.includes('moisture') || query.includes('rain')) {
        if (analysis.irrigationRequired) {
            return `Your soil moisture is low (${currentData.soilMoisture}%). I recommend applying ${analysis.irrigationAmount} liters per hectare. The current rainfall is ${currentData.rainfall}mm, which isn't enough to meet demand.`;
        }
        return `Soil moisture is at ${currentData.soilMoisture}%, which is healthy. No additional irrigation is needed right now.`;
    }

    // 5. Intent: Temperature / Weather
    if (query.includes('temp') || query.includes('weather') || query.includes('hot') || query.includes('cold')) {
        const isOptimal = currentData.temperature >= 20 && currentData.temperature <= 30;
        return `The current temperature is ${currentData.temperature}°C. ` +
            `${isOptimal ? "This is optimal for most tropical and subtropical crops." : "This is outside the ideal range (20-30°C) for most crops, which may stress the plants."}`;
    }

    // 6. Intent: Specific Crop Knowledge
    for (const crop of CROP_DATABASE) {
        if (query.includes(crop.name.toLowerCase())) {
            const prediction = cropPredictions.topPredictions.find(p => p.crop.name === crop.name);
            const opt = crop.optimalConditions;
            return `${crop.name} requires an optimal temperature of ${opt.temperature[0]}-${opt.temperature[1]}°C and moisture levels around ${opt.soilMoisture[0]}-${opt.soilMoisture[1]}%. ` +
                `Current suitability for ${crop.name} is ${prediction?.suitabilityScore ?? 'unknown'}% based on my inference engine.`;
        }
    }

    // 7. Fallback (LLM simulation)
    const fallbacks = [
        "That's an interesting question about your crops. My analysis suggests that maintaining stable moisture levels is your primary goal right now.",
        "I'm processing your request using my agricultural knowledge base. Based on your current data, I recommend watching the temperature trends closely this week.",
        "I'm not quite sure how to answer that specific question, but I can tell you that your crop health is currently at ${analysis.cropCondition.score}% and looks stable.",
        "Interesting! While I'm focused on your real-time data, I can say that current trends in precision agriculture favor the methods you're using."
    ];

    const randomFallback = fallbacks[Math.floor(Math.random() * fallbacks.length)];
    return randomFallback.replace('${analysis.cropCondition.score}', analysis.cropCondition.score.toString());
}
