import { Request, Response } from "express";
import * as authService from "../services/auth.service";

export const register = async (req: Request, res: Response) => {
  try {
    const { user, token } = await authService.registerUser(req.body);
    res.status(201).json({ user: { id: user.id, email: user.email }, token });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { user, token } = await authService.loginUser(req.body);
    res.json({ user: { id: user.id, email: user.email }, token });
  } catch (err: any) {
    res.status(401).json({ error: err.message });
  }
};
