import type { GameStatus } from '../../game/types';

export interface HomePageProps {
  savedStatus?: GameStatus;
  onNewGame: () => void;
  onContinue: () => void;
}
