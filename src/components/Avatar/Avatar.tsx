import type { AvatarProps } from './Avatar.types';
import styles from './Avatar.module.css';

export function Avatar({ avatarId, label, framed = true, onClick }: AvatarProps) {
  const seed = encodeURIComponent(avatarId);
  const src = `https://api.dicebear.com/9.x/pixel-art/svg?seed=${seed}&backgroundColor=transparent`;
  const alt = label && !onClick ? `Аватар игрока ${label}` : '';
  const image = <img className={styles.pixelAvatar} src={src} alt={alt} />;

  if (onClick) {
    return (
      <button
        type="button"
        className={styles.playerAvatar}
        onClick={onClick}
        aria-label={label ? `Выбрать аватар для ${label}` : 'Выбрать аватар'}
        title="Выбрать аватар"
      >
        {image}
      </button>
    );
  }
  return framed ? <span className={styles.playerAvatar}>{image}</span> : image;
}
