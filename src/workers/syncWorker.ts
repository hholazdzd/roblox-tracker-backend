import { getRobloxPlayers } from "../services/robloxClient";
import { playerStore } from "../store/playerStore";
import { config } from "../config";

export async function syncPlayers(userIds: number[]): Promise<void> {
  const players = await getRobloxPlayers(userIds);
  for (const player of players) {
    playerStore.upsert(player);
  }
}

export function startSyncWorker(userIds: number[]): NodeJS.Timeout {
  void syncPlayers(userIds);

  return setInterval(() => {
    void syncPlayers(userIds).catch((error) => {
      console.error("Player sync failed:", error);
    });
  }, config.robloxSyncIntervalMs);
}
