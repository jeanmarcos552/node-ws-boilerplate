import { socketRoomService } from "../../../app/services/socket/socketRoomService";

export function registerEventHandlers(io: any, socket: any) {
  socket.on("join_event", ({ event_id }: { event_id: number }) => {
    socketRoomService.joinEvent(io, socket, event_id);
  });
}
