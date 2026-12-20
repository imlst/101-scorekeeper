import { Button } from 'antd';
import { Dialog } from '../../../components/Dialog/Dialog';
import type { NewGameDialogProps } from './NewGameDialog.types';
import styles from './NewGameDialog.module.css';

export function NewGameDialog({ onClose, onConfirm }: NewGameDialogProps) {
  return (
    <Dialog title="Начать новую партию?" onClose={onClose}>
      <p className={styles.message}>Текущая партия и ее история будут заменены.</p>
      <div className={styles.actions}>
        <Button onClick={onClose}>Отмена</Button>
        <Button type="primary" onClick={onConfirm}>
          Начать новую игру
        </Button>
      </div>
    </Dialog>
  );
}
