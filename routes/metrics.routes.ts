import { Router } from "express";
import { getMetricsHandler, healthCheck } from "../controllers/metrics.controller";

const router = Router();

// **NEW**: Health check endpoint
router.get("/health", healthCheck);

// GET /api/metrics?period=weekly|monthly|ytd (unchanged)
router.get("/", getMetricsHandler);

export default router;