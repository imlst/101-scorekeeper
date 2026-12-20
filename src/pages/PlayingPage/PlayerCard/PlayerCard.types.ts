import type { Player, ScoreEvent } from '../../../game/types';

export interface PlayerCardProps {
  player: Player;
  events: ScoreEvent[];
  onUndo: (eventId: string) => void;
  onAdd: (delta: number) => void;
}
