import { defaultAvatar } from './avatars.ts';
import type { Game } from './types.ts';

export const STORAGE_KEY = 'scorekeeper-101-game-v1';

export function loadGame(): Game | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!isGame(parsed)) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return normalizeGame(parsed);
  } catch {
    return null;
  }
}

export function saveGame(game: Game | null): void {
  try {
    if (game) localStorage.setItem(STORAGE_KEY, JSON.stringify(game));
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    // The game remains usable in memory if browser storage is unavailable.
  }
}

function isGame(value: unknown): value is Game {
  if (!value || typeof value !== 'object') return false;
  const game = value as Partial<Game>;
  return (
    game.schemaVersion === 1 &&
    ['setup', 'playing', 'finished'].includes(String(game.status)) &&
    Array.isArray(game.players) &&
    Array.isArray(game.events) &&
    typeof game.id === 'string' &&
    (game.loserId === null || typeof game.loserId === 'string')
  );
}

function normalizeGame(game: Game): Game {
  return {
    ...game,
    players: game.players.map((player, index) => ({
      ...player,
      avatarId: typeof player.avatarId === 'string' ? player.avatarId : defaultAvatar(index),
    })),
  };
}
