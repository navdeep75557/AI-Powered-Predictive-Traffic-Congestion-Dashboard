import { Router } from "express";
import { getLiveTraffic, getPredictions, simulateTraffic } from "../controllers/trafficController.js";

const router = Router();

router.get("/live", getLiveTraffic);
router.get("/predictions", getPredictions);
router.post("/simulate", simulateTraffic);

export default router;
