// src/middleware/auth.middleware.ts
import { Request, Response, NextFunction } from "express";
import * as authService from "../services/auth.service";

export interface AuthRequest extends Request {
  userId!: number;   // non-null after requireAuth
}

export const requireAuth = (req: AuthRequest, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "No token provided" });

  const payload = authService.verifyToken(token);
  if (!payload) return res.status(401).json({ error: "Invalid token" });

  req.userId = payload.userId;
  next();
};
