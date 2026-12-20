export interface AvatarPickerProps {
  selected: string;
  onClose: () => void;
  onSelect: (avatarId: string) => void;
}
