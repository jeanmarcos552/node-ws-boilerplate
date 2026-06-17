import { socketRoomService } from "../socket/socketRoomService";

type CheckinPayload = {
  event_id: number;
  [key: string]: any;
};

export const eventCheckinService = {
  async processCheckin(payload: CheckinPayload, event_name = "checkin"): Promise<{ ok: boolean }> {
    const room = `event:${payload.event_id}`;
    socketRoomService.broadcast(room, event_name, payload);
    return { ok: true };
  },

  async getActiveConnections(payload: CheckinPayload): Promise<Set<string>> {
    return await socketRoomService.getAllConnections(
      `event:${payload.event_id}`
    );
  },
};
