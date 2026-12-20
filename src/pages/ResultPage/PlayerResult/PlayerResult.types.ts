import type { Player, ScoreEvent } from '../../../game/types';

export interface PlayerResultProps {
  player: Player;
  events: ScoreEvent[];
  onUndo: (eventId: string) => void;
  isLoser: boolean;
}
