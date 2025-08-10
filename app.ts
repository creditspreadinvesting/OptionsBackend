import express from "express";
// import authRouter      from "./routes/auth.routes";
import tradeRouter     from "./routes/trade.routes";
import metricsRouter   from "./routes/metrics.routes";
// import { requireAuth } from "./middleware/auth.middleware";
import cors from "cors"; 

const app = express();
// Allow your frontend origin
app.use(cors());
app.use(express.json());

// app.use("/api/auth",    authRouter);
// app.use("/api/trades",  requireAuth, tradeRouter);
app.use("/api/trades",     tradeRouter);
// app.use("/api/metrics", requireAuth, metricsRouter);
app.use("/api/metrics",    metricsRouter);

// Health-check endpoint
app.get("/", (_req, res) => {
  res.send("🟢 Server is alive!");
});

// Global error handler
app.use((err: any, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

export default app;
