import { generateTrafficReport } from "../services/trafficService.js";

export const getLiveTraffic = async (_req, res, next) => {
  try {
    const report = await generateTrafficReport();
    res.json(report);
  } catch (error) {
    next(error);
  }
};

export const getPredictions = async (_req, res, next) => {
  try {
    const report = await generateTrafficReport();
    res.json({
      generatedAt: report.generatedAt,
      predictions: report.roads.map((road) => road.prediction)
    });
  } catch (error) {
    next(error);
  }
};

export const simulateTraffic = async (req, res, next) => {
  try {
    const payload = Array.isArray(req.body?.roads) ? req.body.roads : [];
    const report = await generateTrafficReport(payload);
    res.status(201).json(report);
  } catch (error) {
    next(error);
  }
};
