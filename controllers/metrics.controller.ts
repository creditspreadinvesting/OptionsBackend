import { Request, Response } from "express";
import { getMetrics, MetricsPeriod } from "../services/metrics.service";

// **NEW**: Health check for the Metrics controller
export const healthCheck = (_req: Request, res: Response) => {
  res.send("🟢 Metrics controller is alive!");
};

// Handler to fetch metrics based on period (unchanged)
export const getMetricsHandler = async (req: Request, res: Response) => {
  try {
    const period = req.query.period as string;
    if (!["weekly", "monthly", "ytd"].includes(period)) {
      return res
        .status(400)
        .json({ error: "Invalid period; must be weekly, monthly, or ytd" });
    }
    const metrics = await getMetrics(period as MetricsPeriod);
    return res.json(metrics);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Failed to fetch metrics" });
  }
};