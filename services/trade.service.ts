// src/services/trade.service.ts
import prisma from "../config";
import { TradeStatus, Strategy } from "@prisma/client";
import { TradeActionType, TradeStatus, Strategy } from "@prisma/client";

export interface CreateTradeInput {
  ticker: string;
  strategy: Strategy;
  strikePrice: number;
  expiryDate: Date;
  entryDate: Date;
  entryPrice: number;
  premium: number;
  notes: string;
  userId: number; // Assuming trades are user-specific
}

export const createTrade = async (data: CreateTradeInput) => {
  return prisma.$transaction(async (tx) => {
    const trade = await tx.trade.create({
      data: {
        //userId:      data.userId,
        ticker:      data.ticker,
        strategy:    data.strategy,
        strikePrice: data.strikePrice,
        expiryDate:  data.expiryDate,
        entryDate:   data.entryDate,
        entryPrice:  data.entryPrice,
        premium:     data.premium,
        status:      TradeStatus.OPEN,
        notes:       data.notes,
        assigned:    false,
        actions: {
          create: {
            action: TradeActionType.OPEN,
            date:   data.entryDate,
            price:  data.entryPrice,
          },
        },
        // NO exitDate or exitPrice here
      },
      include: { actions: true },
    });

    return trade;
  });
};

export const getAllTrades = async (status?: TradeStatus) => {
  const where = status ? { status } : {};
  return prisma.trade.findMany({
    where,
    orderBy: { entryDate: "desc" },
    include: { actions: true },
  });
};

export const getTradeById = async (id: number) => {
  return prisma.trade.findUnique({
    where: { id },
    include: { actions: true },
  });
};

export const deleteTrade = async (id: number) => {
  return prisma.trade.delete({
    where: { id },
  });
};

export const closeTrade = async (
  id: number,
  exitDate: Date,
  exitPrice: number,
  assigned: boolean
) => {
  return prisma.$transaction(async (tx) => {
    // record CLOSE action
    await tx.tradeAction.create({
      data: {
        tradeId: id,
        action: "CLOSE",
        date: exitDate,
        price: exitPrice,
      },
    });

    // update the trade itself
    const trade = await tx.trade.update({
      where: { id },
      data: {
        status: TradeStatus.CLOSED,
        exitDate,
        exitPrice,
        assigned,
      },
      include: { actions: true },
    });

    return trade;
  });
};