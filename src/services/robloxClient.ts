import { config } from '../config';
import { PlayerPresence } from '../types/roblox';

const PRESENCE_URL = 'https://presence.roblox.com/v1/presence/users';

export async function fetchUserPresences(userIds: number[]): Promise<PlayerPresence[]> {
  if (userIds.length === 0) return [];

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (config.robloxCookie) {
    headers['Cookie'] = `.ROBLOSECURITY=${config.robloxCookie}`;
  }

  const response = await fetch(PRESENCE_URL, {
    method: 'POST',
    headers,
    body: JSON.stringify({ userIds }),
  });

  if (!response.ok) {
    throw new Error(`Error en API de Roblox: ${response.status} ${response.statusText}`);
  }

  const data = (await response.json()) as { userPresences: PlayerPresence[] };
  return data.userPresences || [];
}
