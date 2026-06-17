import express from "express";
import helmet from "helmet";
import cors from "cors";
import bodyParser from "body-parser";
import { router } from "./router";

export function createExpressApp() {
  console.log("Criando Express App...");
  const app = express();

  app.use(helmet());
  app.use(cors());
  app.use(bodyParser.json());

  // Log global antes do router
  app.use((req, res, next) => {
    console.log(`[EXPRESS APP] ${req.method} ${req.url}`);
    next();
  });

  console.log("Registrando router...");
  app.use(router);

  // Log se nenhuma rota foi encontrada
  app.use((req, res) => {
    console.log(`[404] Rota não encontrada: ${req.method} ${req.url}`);
    res.status(404).json({ error: "Route not found" });
  });

  return app;
}
