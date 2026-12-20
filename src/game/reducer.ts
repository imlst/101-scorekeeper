import { createGame, createPlayer, MAX_PLAYERS, MIN_PLAYERS } from './createGame.ts';
import { addScore, replayEvents } from './scoring.ts';
import type { Game, GameAction } from './types.ts';

function updated(game: Game, changes: Partial<Game>): Game {
  return { ...game, ...changes, updatedAt: new Date().toISOString() };
}

export function gameReducer(game: Game | null, action: GameAction): Game | null {
  switch (action.type) {
    case 'start-new':
      return createGame();
    case 'restart-same-players':
      return game ? createGame(game.players) : null;
    case 'resume':
      return game;
    case 'clear':
      return null;
    case 'set-player-name':
    case 'set-player-avatar': {
      if (game?.status !== 'setup') return game;
      const changes =
        action.type === 'set-player-name' ? { name: action.name } : { avatarId: action.avatarId };
      return updated(game, {
        players: game.players.map((player) =>
          player.id === action.id ? { ...player, ...changes } : player
        ),
      });
    }
    case 'add-player':
      if (game?.status !== 'setup' || game.players.length >= MAX_PLAYERS) return game;
      return updated(game, { players: [...game.players, createPlayer(game.players.length)] });
    case 'remove-player':
      if (game?.status !== 'setup' || game.players.length <= MIN_PLAYERS) return game;
      return updated(game, { players: game.players.filter((player) => player.id !== action.id) });
    case 'start-game':
      if (game?.status !== 'setup') return game;
      return updated(game, { status: 'playing' });
    case 'add-score': {
      if (game?.status !== 'playing' || !Number.isSafeInteger(action.delta) || action.delta === 0) {
        return game;
      }
      const player = game.players.find((item) => item.id === action.playerId);
      return player ? updated(game, addScore(game, player, action.delta)) : game;
    }
    case 'undo-score': {
      if (!game) return game;
      const events = game.events.filter((event) => event.id !== action.eventId);
      if (events.length === game.events.length) return game;
      return updated(game, replayEvents(events, game.players));
    }
  }
}
