import { roadNetwork } from "../data/seedTraffic.js";
import { clamp, getCongestionLevel, getTrendLabel } from "../utils/metrics.js";

const previousState = new Map();

const randomBetween = (min, max) => Math.random() * (max - min) + min;

const resolveTrafficPattern = (index) => {
  const cycle = Date.now() / 1000 / 60;
  const wave = Math.sin(cycle + index) * 0.5 + 0.5;
  return wave;
};

export const simulateTrafficSnapshot = (customPayload = []) => {
  if (Array.isArray(customPayload) && customPayload.length) {
    return customPayload.map((item) => buildTrafficState(item));
  }

  return roadNetwork.map((road, index) => {
    const previous = previousState.get(road.id);
    const pattern = resolveTrafficPattern(index);
    const demand = road.capacity * (0.42 + pattern * 0.7);
    const incidentChance = Math.random();
    const anomalyPenalty = incidentChance > 0.9 ? randomBetween(8, 18) : 0;
    const vehicleCount = Math.round(clamp(demand + randomBetween(-16, 18), 28, road.capacity * 1.35));
    const speedDrop = (vehicleCount / road.capacity) * 20 + anomalyPenalty;
    const averageSpeed = clamp(road.baselineSpeed - speedDrop + randomBetween(-3.5, 2.5), 8, road.baselineSpeed + 4);
    const current = buildTrafficState({
      roadId: road.id,
      roadName: road.name,
      corridor: road.corridor,
      capacity: road.capacity,
      baselineSpeed: road.baselineSpeed,
      vehicleCount,
      averageSpeed,
      timestamp: new Date().toISOString(),
      location: road.coordinates
    }, previous);

    previousState.set(road.id, current);
    return current;
  });
};

const buildTrafficState = (item, previous = undefined) => {
  const capacity = item.capacity ?? 180;
  const baselineSpeed = item.baselineSpeed ?? 40;
  const vehicleCount = item.vehicleCount ?? 80;
  const averageSpeed = item.averageSpeed ?? 32;
  const trafficDensity = Number((vehicleCount / capacity).toFixed(2));
  const speedPenalty = ((baselineSpeed - averageSpeed) / baselineSpeed) * 55;
  const volumePenalty = trafficDensity * 45;
  const congestionScore = Math.round(clamp(speedPenalty + volumePenalty, 0, 100));
  const prevSpeed = previous?.averageSpeed ?? averageSpeed;
  const prevCount = previous?.vehicleCount ?? vehicleCount;
  const speedDelta = Number((averageSpeed - prevSpeed).toFixed(1));
  const vehicleDelta = vehicleCount - prevCount;
  const anomalyDetected = speedDelta <= -8;

  return {
    roadId: item.roadId,
    roadName: item.roadName,
    corridor: item.corridor ?? "Urban Corridor",
    timestamp: item.timestamp ?? new Date().toISOString(),
    location: item.location ?? [],
    capacity,
    baselineSpeed,
    vehicleCount,
    averageSpeed: Number(averageSpeed.toFixed(1)),
    trafficDensity,
    congestionScore,
    congestionLevel: getCongestionLevel(congestionScore),
    trend: {
      speedDelta,
      vehicleDelta,
      vehicleTrend: getTrendLabel(vehicleDelta),
      speedTrend: getTrendLabel(-speedDelta)
    },
    anomalyDetected
  };
};
