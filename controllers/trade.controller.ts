// src/controllers/trade.controller.ts
import { Response } from "express";
//import { AuthRequest } from "../middleware/auth.middleware";
import * as tradeService from "../services/trade.service";
import { TradeStatus } from "@prisma/client";

export const createTrade = async (req: Request, res: Response) => {
  try {
    const trade = await tradeService.createTrade(req.body);
    return res.status(201).json(trade);
  } catch (err: any) {
    console.error("🔥 createTrade error:", err);
    return res
      .status(500)
      .json({ error: err.message ?? "Unknown error" });
  }
};

export const getAllTrades = async (req: Request, res: Response) => {
  try {
    const { status } = req.query;
    const trades = await tradeService.getAllTrades(
      status as any /* TradeStatus or undefined */
    );
    return res.json(trades);
  } catch (err: any) {
    console.error("🔥 getAllTrades error:", err);
    return res.status(500).json({ error: err.message });
  }
};

export const getTradeById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const trade = await tradeService.getTradeById(id);
    if (!trade) {
      return res.status(404).json({ error: "Trade not found" });
    }
    return res.json(trade);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Failed to fetch trade" });
  }
};

export const closeTrade = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const { exitDate, exitPrice, assigned } = req.body;
    const trade = await tradeService.closeTrade(
      id,
      new Date(exitDate),
      exitPrice,
      assigned
    );
    return res.json(trade);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Failed to close trade" });
  }
};

export const deleteTrade = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    await tradeService.deleteTrade(id);
    return res.status(204).send();
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Failed to delete trade" });
  }
};

export const healthCheck = (_req: Request, res: Response) => {
  res.send("🟢 Trade controller is alive!");
};