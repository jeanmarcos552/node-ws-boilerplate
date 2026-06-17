import { Server, Socket } from "socket.io";

let ioInstance: Server | null = null;

export const socketRoomService = {
  init(io: Server): void {
    ioInstance = io;
  },

  broadcast(room: string, event: string, data: any): void {
    if (!ioInstance) {
      throw new Error("Socket.IO instance not initialized");
    }
    ioInstance.to(room).emit(event, data);
  },

  joinEvent(io: Server, socket: Socket, eventId: number): void {
    const room = `event:${eventId}`;
    socket.join(room);
  },

  getAllConnections(room: string): Set<string> {
    if (!ioInstance) {
      throw new Error("Socket.IO instance not initialized");
    }
    return ioInstance.sockets.adapter.rooms.get(room) || new Set();
  },
};
