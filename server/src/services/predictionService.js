import OpenAI from "openai";
import { clamp, getCongestionLevel } from "../utils/metrics.js";

const openai = process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;

const buildLocalPrediction = (snapshot) => {
  const pressure = snapshot.trafficDensity * 40;
  const slowdown = ((snapshot.baselineSpeed - snapshot.averageSpeed) / snapshot.baselineSpeed) * 35;
  const trendImpact = snapshot.trend.vehicleDelta * 0.7 + Math.max(0, -snapshot.trend.speedDelta) * 2.4;
  const anomalyImpact = snapshot.anomalyDetected ? 14 : 0;
  const predictedScore = Math.round(clamp(snapshot.congestionScore + pressure * 0.15 + slowdown * 0.35 + trendImpact + anomalyImpact, 0, 100));
  const predictedStatus = getCongestionLevel(predictedScore);
  const confidence = Number(clamp(0.58 + predictedScore / 220 + (snapshot.anomalyDetected ? 0.08 : 0), 0.55, 0.97).toFixed(2));

  let reason = "Traffic conditions are stable with no near-term build-up indicators.";

  if (snapshot.anomalyDetected) {
    reason = "A sudden speed drop suggests a blockage or signal disruption that could accelerate congestion.";
  } else if (snapshot.trend.vehicleDelta > 8 && snapshot.trend.speedDelta < -3) {
    reason = "Vehicle count is rising while average speed is falling, indicating queue build-up.";
  } else if (predictedStatus === "moderate" || predictedStatus === "heavy") {
    reason = "Current density and below-baseline speed suggest this corridor is likely to worsen in the next 15-30 minutes.";
  }

  return {
    location: snapshot.roadName,
    current_status: snapshot.congestionLevel,
    predicted_status: predictedStatus,
    confidence,
    reason,
    predictedScore,
    etaMinutes: predictedStatus === "heavy" ? 15 : 30
  };
};

const buildPrompt = (prediction) =>
  `You are a traffic operations analyst. Rewrite this traffic prediction as one concise operational reason for a dashboard.
Location: ${prediction.location}
Current status: ${prediction.current_status}
Predicted status: ${prediction.predicted_status}
Confidence: ${prediction.confidence}
Current reason: ${prediction.reason}
Return only a single sentence.`;

export const enrichPredictions = async (predictions) => {
  if (!openai) {
    return predictions;
  }

  try {
    const enriched = await Promise.all(
      predictions.map(async (prediction) => {
        const response = await openai.responses.create({
          model: "gpt-4.1-mini",
          input: buildPrompt(prediction)
        });

        return {
          ...prediction,
          reason: response.output_text?.trim() || prediction.reason
        };
      })
    );

    return enriched;
  } catch (error) {
    console.warn("OpenAI enrichment failed. Using local reasoning instead.");
    console.warn(error.message);
    return predictions;
  }
};

export const predictCongestion = async (snapshots) => {
  const localPredictions = snapshots.map(buildLocalPrediction);
  return enrichPredictions(localPredictions);
};
