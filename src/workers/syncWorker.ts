import { Server as SocketIOServer } from 'socket.io';
import { config } from '../config';
import { fetchUserPresences } from '../services/robloxClient';
import { playerStore } from '../store/playerStore';

let timer: NodeJS.Timeout | null = null;

export function startSyncWorker(io: SocketIOServer): void {
  const sync = async () => {
    const tracked = playerStore.getAll();
    if (tracked.length === 0) return;

    const userIds = tracked.map((p) => p.userId);

    try {
      const presences = await fetchUserPresences(userIds);
      for (const presence of presences) {
        const result = playerStore.updatePresence(presence.userId, presence);
        if (result && result.changed) {
          io.emit('player:update', result.player);
        }
      }
    } catch (error) {
      console.error('Error sincronizando presencias:', error);
    }
  };

  sync();
  timer = setInterval(sync, config.syncIntervalMs);
}

export function stopSyncWorker(): void {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
}
