import { DeleteOutlined, SyncOutlined } from '@ant-design/icons';
import { Button, Input } from 'antd';
import { Avatar } from '../../../components/Avatar/Avatar';
import { randomPlayerName } from './randomPlayerName';
import type { PlayerRowProps } from './PlayerRow.types';
import styles from './PlayerRow.module.css';

export function PlayerRow({
  player,
  number,
  otherNames,
  onNameChange,
  onPickAvatar,
  onRemove,
}: PlayerRowProps) {
  const label = player.name || `игрока ${number}`;
  return (
    <div className={onRemove ? styles.setupRow : styles.noDelete}>
      <Avatar avatarId={player.avatarId} label={label} onClick={onPickAvatar} />
      <Input
        className="app-input"
        size="large"
        value={player.name}
        maxLength={24}
        placeholder={`Имя игрока ${number}`}
        onChange={(event) => onNameChange(event.target.value)}
        onPressEnter={(event) => event.currentTarget.blur()}
      />
      <Button
        type="text"
        icon={<SyncOutlined />}
        aria-label={`Сгенерировать имя для игрока ${number}`}
        title="Сгенерировать случайное имя"
        onClick={() => onNameChange(randomPlayerName(otherNames))}
      />
      {onRemove && (
        <Button
          type="text"
          danger
          icon={<DeleteOutlined />}
          aria-label={`Удалить ${label}`}
          onClick={onRemove}
        />
      )}
    </div>
  );
}
