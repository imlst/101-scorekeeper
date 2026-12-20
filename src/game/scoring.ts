import type { Game, Player, ScoreEvent } from './types.ts';

export const SCORE_LIMIT = 101;

function calculateScore(scoreBefore: number, delta: number) {
  const rawScore = scoreBefore + delta;
  const reset = Math.abs(rawScore) === SCORE_LIMIT;
  return { scoreBefore, rawScore, scoreAfter: reset ? 0 : rawScore, reset };
}

function isLoss(score: number) {
  return Math.abs(score) > SCORE_LIMIT;
}

type ScoreChanges = Pick<Game, 'players' | 'events' | 'status' | 'loserId'>;

export function addScore(game: Game, player: Player, delta: number): ScoreChanges {
  const event: ScoreEvent = {
    id: crypto.randomUUID(),
    playerId: player.id,
    delta,
    ...calculateScore(player.score, delta),
    createdAt: new Date().toISOString(),
  };
  const lost = isLoss(event.rawScore);
  return {
    status: lost ? 'finished' : 'playing',
    loserId: lost ? player.id : null,
    players: game.players.map((item) =>
      item.id === player.id ? { ...item, score: event.scoreAfter } : item
    ),
    events: [...game.events, event],
  };
}

export function replayEvents(events: ScoreEvent[], players: Player[]): ScoreChanges {
  const scores = new Map(players.map((player) => [player.id, 0]));
  let loserId: string | null = null;

  const recalculatedEvents = events.map((event) => {
    const score = calculateScore(scores.get(event.playerId) ?? 0, event.delta);
    if (!loserId && isLoss(score.rawScore)) loserId = event.playerId;
    scores.set(event.playerId, score.scoreAfter);
    return { ...event, ...score };
  });

  return {
    events: recalculatedEvents,
    players: players.map((player) => ({ ...player, score: scores.get(player.id) ?? 0 })),
    status: loserId ? 'finished' : 'playing',
    loserId,
  };
}
