import type { RobloxPlayer } from "../types/roblox";

export async function getRobloxPlayers(userIds: number[]): Promise<RobloxPlayer[]> {
  if (userIds.length === 0) {
    return [];
  }

  const response = await fetch("https://users.roblox.com/v1/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userIds, excludeBannedUsers: false }),
  });

  if (!response.ok) {
    throw new Error(`Roblox API returned ${response.status}`);
  }

  const data = (await response.json()) as {
    data: Array<{
      id: number;
      name: string;
      displayName: string;
      isBanned: boolean;
    }>;
  };

  return data.data.map((player) => ({
    ...player,
    updatedAt: new Date().toISOString(),
  }));
}
