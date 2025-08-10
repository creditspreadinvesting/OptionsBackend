// src/routes/trade.routes.ts
import { Router } from "express";
import {
  createTrade,
  getAllTrades,
  getTradeById,
  closeTrade,
  deleteTrade,
  healthCheck,
} from "../controllers/trade.controller";

const router = Router();

// Health check
router.get("/health", healthCheck);

// Create a new trade
router.post("/", createTrade);

// List trades (optional ?status=OPEN|CLOSED)
router.get("/", getAllTrades);

// Get one trade
router.get("/:id", getTradeById);

// Close a trade
router.put("/:id/close", closeTrade);

// Delete a trade
router.delete("/:id", deleteTrade);

export default router;