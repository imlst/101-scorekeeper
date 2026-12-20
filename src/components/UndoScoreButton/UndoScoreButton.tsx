import { UndoOutlined } from '@ant-design/icons';
import { Button } from 'antd';
import type { UndoScoreButtonProps } from './UndoScoreButton.types';
import styles from './UndoScoreButton.module.css';

export function UndoScoreButton({ event, onUndo, compact }: UndoScoreButtonProps) {
  return (
    <Button
      type="text"
      size="small"
      className={compact ? styles.compact : styles.undoScoreButton}
      icon={<UndoOutlined />}
      onClick={() => onUndo(event.id)}
      aria-label={`Отменить изменение ${event.delta > 0 ? '+' : ''}${event.delta}`}
      title="Отменить изменение"
    />
  );
}
