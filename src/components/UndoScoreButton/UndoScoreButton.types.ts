import type { ScoreEvent } from '../../game/types';

export interface UndoScoreButtonProps {
  event: ScoreEvent;
  onUndo: (eventId: string) => void;
  compact?: boolean;
}
