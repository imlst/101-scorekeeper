import assert from 'node:assert/strict';
import test from 'node:test';
import { gameReducer } from '../src/game/reducer.ts';

function startGame() {
  let game = gameReducer(null, { type: 'start-new' });
  for (const [index, player] of game.players.entries()) {
    game = gameReducer(game, { type: 'set-player-name', id: player.id, name: `Игрок ${index + 1}` });
  }
  return gameReducer(game, { type: 'start-game' });
}

function score(game, delta, index = 0) {
  return gameReducer(game, { type: 'add-score', playerId: game.players[index].id, delta });
}

for (const sign of [1, -1]) {
  test(`При ${sign * 101} очках счёт обнуляется, партия продолжается`, () => {
    const game = score(score(startGame(), sign * 81), sign * 20);
    assert.equal(game.status, 'playing');
    assert.equal(game.players[0].score, 0);
    assert.equal(game.events[1].rawScore, sign * 101);
    assert.equal(game.events[1].reset, true);
  });

  test(`При ${sign * 102} очках партия завершается для всех до отмены записи`, () => {
    const game = score(score(startGame(), sign * 82), sign * 20);
    assert.equal(game.status, 'finished');
    assert.equal(game.loserId, game.players[0].id);
    assert.equal(score(game, 5, 1), game);

    const resumed = gameReducer(game, { type: 'undo-score', eventId: game.events[1].id });
    assert.equal(resumed.status, 'playing');
    assert.equal(resumed.loserId, null);
    assert.equal(resumed.players[0].score, sign * 82);
  });
}

test('Отмена ранней записи пересчитывает последующие обнуления и итог', () => {
  let game = score(startGame(), 40);
  game = score(game, 12, 1);
  game = score(game, 61);
  game = score(game, 45);
  const updated = gameReducer(game, { type: 'undo-score', eventId: game.events[0].id });
  assert.equal(updated.events[1].reset, false);
  assert.equal(updated.events[2].scoreBefore, 61);
  assert.deepEqual(updated.players.map((player) => player.score), [106, 12]);
  assert.equal(updated.loserId, game.players[0].id);
});

test('Повторная партия сохраняет имена и аватары и очищает историю', () => {
  const game = score(startGame(), 110);
  const next = gameReducer(game, { type: 'restart-same-players' });
  assert.equal(next.status, 'playing');
  assert.equal(next.loserId, null);
  assert.deepEqual(next.events, []);
  next.players.forEach((player, index) => {
    assert.equal(player.name, game.players[index].name);
    assert.equal(player.avatarId, game.players[index].avatarId);
    assert.equal(player.score, 0);
  });
});
