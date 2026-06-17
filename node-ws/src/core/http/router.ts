import { Router } from "express";
import { env } from "../config/env";
import { healthController } from "../../app/controllers/healthController";
import {
  eventCheckinController,
  getEventActiveConnections,
} from "../../app/controllers/events/eventCheckinController";

export const router = Router();

console.log("Router carregado - registrando rotas...");

// Middleware para logar todas as requisições que chegam ao router
router.use((req, res, next) => {
  console.log(`[ROUTER] ${req.method} ${req.url}`);
  next();
});

router.get("/health", healthController);

router.post("/events/checkin", (req, res) => {
  const apiKey = req.header("X-API-KEY");
  if (apiKey !== env.WS_HTTP_API_KEY) {
    return res.status(401).json({ error: "unauthorized" });
  }
  return eventCheckinController(req, res);
});

router.get("/events/connections/:id", (req, res) => {
  const apiKey = req.header("X-API-KEY");
  if (apiKey !== env.WS_HTTP_API_KEY) {
    return res.status(401).json({ error: "unauthorized" });
  }

  return getEventActiveConnections(req, res);
});
