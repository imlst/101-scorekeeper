import type { Dispatch } from 'react';
import type { Game, GameAction } from '../../game/types';

export interface PlayingPageProps {
  game: Game;
  dispatch: Dispatch<GameAction>;
  onHome: () => void;
}
