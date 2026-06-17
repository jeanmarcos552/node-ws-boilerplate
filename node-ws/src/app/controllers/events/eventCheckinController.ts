import { Request, Response } from "express";
import { eventCheckinService } from "../../services/events/eventCheckinService";

export const eventCheckinController = (req: Request, res: Response) => {
  try {
    const { event, payload } = req.body;

    if (!event || !payload || !payload.event_id) {
      return res.status(400).json({ error: "invalid payload" });
    }

    eventCheckinService.processCheckin(payload, event);

    return res.status(200).json({
      ok: true,
      message: "Event broadcasted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      error: "Internal server error",
      message: error instanceof Error ? error.message : String(error),
    });
  }
};

export const getEventActiveConnections = async (
  req: Request,
  res: Response
) => {
  try {
    const event_id = parseInt(req.params.id);

    const connections = await eventCheckinService.getActiveConnections({ event_id });

    return res.status(200).json({
      event_id,
      total_connections: connections.size,
      connections: Array.from(connections),
    });
  } catch (error) {
    return res.status(500).json({
      error: "Internal server error",
      message: error instanceof Error ? error.message : String(error),
    });
  }
};
