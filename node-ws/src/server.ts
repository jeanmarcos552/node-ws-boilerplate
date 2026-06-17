import http from "http";
import { createExpressApp } from "./core/http/expressApp";
import { createSocketServer } from "./core/socket/socketServer";
import { env } from "./core/config/env";
import { logger } from "./core/config/logger";

export function createHttpServer() {
  const app = createExpressApp();
  const server = http.createServer(app);

  console.log("Servidor HTTP criado");

  createSocketServer(server);

  server.listen(env.PORT, () => {
    logger.info(`HTTP/WS server on port ${env.PORT}`);
    console.log(`Servidor rodando em http://localhost:${env.PORT}`);
    console.log(`Testando: curl http://localhost:${env.PORT}/health`);
  });

  // Log se houver erro ao iniciar o servidor
  server.on("error", (error) => {
    console.error("Erro ao iniciar servidor:", error);
  });
}
