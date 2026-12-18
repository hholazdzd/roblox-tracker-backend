import dotenv from 'dotenv';
dotenv.config();

export const config = {
  port: Number(process.env.PORT) || 3000,
  syncIntervalMs: Number(process.env.SYNC_INTERVAL_MS) || 15000,
  robloxCookie: process.env.ROBLOX_COOKIE || '',
};
