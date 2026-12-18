import type { RobloxPlayer } from "../types/roblox";

const players = new Map<number, RobloxPlayer>();

export const playerStore = {
  getAll(): RobloxPlayer[] {
    return Array.from(players.values());
  },

  getById(id: number): RobloxPlayer | undefined {
    return players.get(id);
  },

  upsert(player: RobloxPlayer): void {
    players.set(player.id, player);
  },

  remove(id: number): boolean {
    return players.delete(id);
  },
};
