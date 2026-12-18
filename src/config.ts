import "dotenv/config";

export const config = {
  port: Number(process.env.PORT ?? 3000),
  robloxSyncIntervalMs: Number(process.env.ROBLOX_SYNC_INTERVAL_MS ?? 300_000),
};
