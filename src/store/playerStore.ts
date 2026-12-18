import { PlayerPresence, TrackedPlayer } from '../types/roblox';

const players = new Map<number, TrackedPlayer>();

export const playerStore = {
  getAll(): TrackedPlayer[] {
    return Array.from(players.values());
  },

  getById(userId: number): TrackedPlayer | undefined {
    return players.get(userId);
  },

  add(userId: number, username: string): TrackedPlayer {
    const existing = players.get(userId);
    if (existing) return existing;

    const newPlayer: TrackedPlayer = {
      userId,
      username,
      presence: null,
      updatedAt: new Date().toISOString(),
    };
    players.set(userId, newPlayer);
    return newPlayer;
  },

  remove(userId: number): boolean {
    return players.delete(userId);
  },

  updatePresence(userId: number, newPresence: PlayerPresence): { changed: boolean; player: TrackedPlayer } | null {
    const player = players.get(userId);
    if (!player) return null;

    const prev = player.presence;
    const changed =
      !prev ||
      prev.userPresenceType !== newPresence.userPresenceType ||
      prev.lastLocation !== newPresence.lastLocation ||
      prev.gameId !== newPresence.gameId;

    if (changed) {
      player.presence = newPresence;
      player.updatedAt = new Date().toISOString();
      players.set(userId, player);
    }

    return { changed, player };
  },
};
