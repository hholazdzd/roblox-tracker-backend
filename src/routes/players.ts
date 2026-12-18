import { Router } from "express";
import { playerStore } from "../store/playerStore";
import { syncPlayers } from "../workers/syncWorker";

export const playersRouter = Router();

playersRouter.get("/", (_request, response) => {
  response.json(playerStore.getAll());
});

playersRouter.get("/:id", (request, response) => {
  const id = Number(request.params.id);

  if (!Number.isInteger(id)) {
    response.status(400).json({ error: "Invalid player ID" });
    return;
  }

  const player = playerStore.getById(id);
  if (!player) {
    response.status(404).json({ error: "Player not found" });
    return;
  }

  response.json(player);
});

playersRouter.post("/sync", async (request, response, next) => {
  const userIds = request.body?.userIds;

  if (!Array.isArray(userIds) || !userIds.every((id) => Number.isInteger(id))) {
    response.status(400).json({ error: "userIds must be an array of integers" });
    return;
  }

  try {
    await syncPlayers(userIds);
    response.json({ synced: userIds.length });
  } catch (error) {
    next(error);
  }
});
