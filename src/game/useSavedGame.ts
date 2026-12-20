import { useEffect, useReducer } from 'react';
import { gameReducer } from './reducer';
import { loadGame, saveGame } from './storage';

export function useSavedGame() {
  const [game, dispatch] = useReducer(gameReducer, undefined, loadGame);
  useEffect(() => saveGame(game), [game]);
  return { game, dispatch };
}
