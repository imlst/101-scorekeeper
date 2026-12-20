import type { ScoreEvent } from '../../../game/types';

export interface ScoreHistoryProps {
  events: ScoreEvent[];
  onUndo: (eventId: string) => void;
}
