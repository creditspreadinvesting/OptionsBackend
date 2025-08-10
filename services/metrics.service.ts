import prisma from "../config";
import { TradeStatus } from "@prisma/client";
import { startOfWeek, startOfMonth, startOfYear } from "date-fns";

export type MetricsPeriod = "weekly" | "monthly" | "ytd";

export interface Metrics {
  totalPremium: number;
  totalPL: number;
  winRate: number;
  count: {
    open: number;
    closed: number;
  };
}

export const getMetrics = async (period: MetricsPeriod): Promise<Metrics> => {
  const now = new Date();
  let startDate: Date;

  switch (period) {
    case "weekly":
      startDate = startOfWeek(now);
      break;
    case "monthly":
      startDate = startOfMonth(now);
      break;
    case "ytd":
      startDate = startOfYear(now);
      break;
    default:
      startDate = new Date(0);
  }

  // Fetch closed trades since startDate
  const closedTrades = await prisma.trade.findMany({
    where: {
      status: TradeStatus.CLOSED,
      exitDate: { gte: startDate },
    },
    select: {
      premium: true,
      entryPrice: true,
      exitPrice: true,
    },
  });

  const totalPremium = closedTrades.reduce((sum, t) => sum + t.premium, 0);
  const totalPL = closedTrades.reduce(
    (sum, t) => sum + ((t.exitPrice ?? 0) - t.entryPrice + t.premium),
    0
  );
  const closedCount = closedTrades.length;
  const winCount = closedTrades.filter(
    t => (t.exitPrice ?? 0) - t.entryPrice + t.premium > 0
  ).length;

  // Count open trades
  const openCount = await prisma.trade.count({ where: { status: TradeStatus.OPEN } });

  const winRate = closedCount > 0 ? winCount / closedCount : 0;

  return {
    totalPremium,
    totalPL,
    winRate,
    count: { open: openCount, closed: closedCount },
  };
};