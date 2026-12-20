import { defaultAvatar } from './avatars.ts';
import type { Game, Player } from './types.ts';

export const MIN_PLAYERS = 2;
export const MAX_PLAYERS = 5;

export function createPlayer(index: number, name = '', avatarId = defaultAvatar(index)): Player {
  return { id: crypto.randomUUID(), name, score: 0, avatarId };
}

export function createGame(roster?: Player[]): Game {
  const timestamp = new Date().toISOString();
  const players = roster
    ? roster.map(({ name, avatarId }, index) => createPlayer(index, name, avatarId))
    : Array.from({ length: MIN_PLAYERS }, (_, index) => createPlayer(index));

  return {
    schemaVersion: 1,
    id: crypto.randomUUID(),
    status: roster ? 'playing' : 'setup',
    players,
    events: [],
    loserId: null,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
}
