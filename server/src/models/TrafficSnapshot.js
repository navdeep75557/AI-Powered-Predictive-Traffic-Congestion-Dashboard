import mongoose from "mongoose";

const coordinateSchema = new mongoose.Schema(
  {
    lat: Number,
    lng: Number
  },
  { _id: false }
);

const trafficSnapshotSchema = new mongoose.Schema(
  {
    roadId: { type: String, required: true },
    roadName: { type: String, required: true },
    vehicleCount: { type: Number, required: true },
    averageSpeed: { type: Number, required: true },
    trafficDensity: { type: Number, required: true },
    congestionLevel: { type: String, required: true },
    anomalyDetected: { type: Boolean, default: false },
    timestamp: { type: Date, required: true },
    location: [coordinateSchema]
  },
  { timestamps: true }
);

export const TrafficSnapshot = mongoose.model("TrafficSnapshot", trafficSnapshotSchema);
