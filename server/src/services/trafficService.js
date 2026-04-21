import { TrafficSnapshot } from "../models/TrafficSnapshot.js";
import { isMongoReady } from "../config/db.js";
import { simulateTrafficSnapshot } from "./simulationService.js";
import { predictCongestion } from "./predictionService.js";

let memoryStore = [];

const rankByScore = (items) => [...items].sort((a, b) => b.congestionScore - a.congestionScore);

export const generateTrafficReport = async (customPayload = []) => {
  const snapshots = simulateTrafficSnapshot(customPayload);
  const predictions = await predictCongestion(snapshots);

  const merged = snapshots.map((snapshot) => {
    const prediction = predictions.find((item) => item.location === snapshot.roadName);
    return {
      ...snapshot,
      prediction
    };
  });

  if (isMongoReady()) {
    await TrafficSnapshot.insertMany(
      merged.map((item) => ({
        roadId: item.roadId,
        roadName: item.roadName,
        vehicleCount: item.vehicleCount,
        averageSpeed: item.averageSpeed,
        trafficDensity: item.trafficDensity,
        congestionLevel: item.congestionLevel,
        anomalyDetected: item.anomalyDetected,
        timestamp: item.timestamp,
        location: item.location
      }))
    );
  } else {
    memoryStore = merged;
  }

  const topCongestedAreas = rankByScore(merged).slice(0, 4);
  const predictedHotspots = predictions
    .filter((item) => item.predicted_status !== "smooth")
    .sort((a, b) => b.confidence - a.confidence);

  return {
    generatedAt: new Date().toISOString(),
    totalRoads: merged.length,
    topCongestedAreas,
    predictedHotspots,
    roads: merged
  };
};

export const getLatestSnapshots = async () => {
  if (isMongoReady()) {
    const docs = await TrafficSnapshot.find().sort({ createdAt: -1 }).limit(12).lean();
    return docs;
  }

  return memoryStore;
};
