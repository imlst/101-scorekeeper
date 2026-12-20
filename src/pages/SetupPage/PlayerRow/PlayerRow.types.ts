import type { Player } from '../../../game/types';

export interface PlayerRowProps {
  player: Player;
  number: number;
  otherNames: string[];
  onNameChange: (value: string) => void;
  onPickAvatar: () => void;
  onRemove?: () => void;
}
