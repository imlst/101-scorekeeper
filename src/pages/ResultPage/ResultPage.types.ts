import type { Dispatch } from 'react';
import type { Game, GameAction } from '../../game/types';

export interface ResultPageProps {
  game: Game;
  dispatch: Dispatch<GameAction>;
  onHome: () => void;
}
