import { Request, Response } from "express";

export function healthController(req: Request, res: Response): void {
  res.json({ ok: true });
}
