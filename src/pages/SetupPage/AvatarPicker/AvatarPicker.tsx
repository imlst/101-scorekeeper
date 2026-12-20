import { Button } from 'antd';
import { Avatar } from '../../../components/Avatar/Avatar';
import { Dialog } from '../../../components/Dialog/Dialog';
import { AVATAR_OPTIONS } from '../../../game/avatars';
import type { AvatarPickerProps } from './AvatarPicker.types';
import styles from './AvatarPicker.module.css';

export function AvatarPicker({ selected, onClose, onSelect }: AvatarPickerProps) {
  return (
    <Dialog
      title="Выберите аватар"
      className={styles.avatarDialog}
      onClose={onClose}
      headerAction={
        <Button
          className={styles.close}
          type="text"
          onClick={onClose}
          aria-label="Закрыть выбор аватара"
        >
          ×
        </Button>
      }
    >
      <div className={styles.avatarOptions}>
        {AVATAR_OPTIONS.map((avatarId) => (
          <button
            type="button"
            key={avatarId}
            className={styles.avatarOption}
            aria-pressed={selected === avatarId}
            onClick={() => onSelect(avatarId)}
            aria-label={`Выбрать аватар ${avatarId}`}
          >
            <Avatar avatarId={avatarId} framed={false} />
          </button>
        ))}
      </div>
    </Dialog>
  );
}
