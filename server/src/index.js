import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import trafficRoutes from "./routes/trafficRoutes.js";
import { connectDatabase } from "./config/db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "*"
  })
);
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "traffic-dashboard-api"
  });
});

app.use("/api/traffic", trafficRoutes);

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({
    message: "Something went wrong while processing traffic intelligence.",
    details: error.message
  });
});

const boot = async () => {
  const dbState = await connectDatabase();

  app.listen(PORT, () => {
    console.log(`Traffic API running on port ${PORT} in ${dbState.mode} mode`);
  });
};

boot();
