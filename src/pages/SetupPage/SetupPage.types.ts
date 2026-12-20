import type { Dispatch } from 'react';
import type { Player, GameAction } from '../../game/types';

export interface SetupPageProps {
  players: Player[];
  dispatch: Dispatch<GameAction>;
  onHome: () => void;
}
