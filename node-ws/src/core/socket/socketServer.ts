import { Server } from "socket.io";
import { registerEventHandlers } from "./socketHandlers/eventSocketHandler";
import { logger } from "../config/logger";
import { authSocketMiddleware } from "./middlewares/authSocketMiddleware";
import { socketRoomService } from "../../app/services/socket/socketRoomService";

export function createSocketServer(httpServer: any) {
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
    },
  });

  io.use(authSocketMiddleware);

  // Inicializa o socketRoomService com a instância do Socket.IO
  console.log("Inicializando socketRoomService...");
  socketRoomService.init(io);

  io.on("connection", (socket) => {
    logger.info(`Socket connected: ${socket.id}`);

    registerEventHandlers(io, socket);

    socket.on("disconnect", () =>
      logger.info(`Socket disconnected: ${socket.id}`)
    );
  });

  return io;
}
