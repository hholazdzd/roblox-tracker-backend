export type PresenceType = 0 | 1 | 2 | 3; // 0: Offline, 1: Online, 2: InGame, 3: InStudio

export interface PlayerPresence {
  userPresenceType: PresenceType;
  lastLocation: string;
  placeId: number | null;
  rootPlaceId: number | null;
  gameId: string | null;
  universeId: number | null;
  userId: number;
  lastOnline: string;
}

export interface TrackedPlayer {
  userId: number;
  username: string;
  presence: PlayerPresence | null;
  updatedAt: string;
}
