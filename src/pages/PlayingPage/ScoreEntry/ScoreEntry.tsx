import { useState } from 'react';
import { EnterOutlined } from '@ant-design/icons';
import { Button, Input } from 'antd';
import type { ScoreEntryProps } from './ScoreEntry.types';
import styles from './ScoreEntry.module.css';

export function ScoreEntry({ playerName, onAdd }: ScoreEntryProps) {
  const [delta, setDelta] = useState('');
  const [error, setError] = useState('');

  const submit = () => {
    const score = Number(delta);
    if (!delta || !Number.isSafeInteger(score) || score < 1) {
      setError('Введите целое положительное число.');
      return;
    }
    onAdd(score);
    setDelta('');
    setError('');
  };

  return (
    <div className={styles.scoreEntry}>
      <label>Очки за раздачу</label>
      <div className={styles.scoreInputRow}>
        <Button size="large" className={styles.scorePenalty} onClick={() => onAdd(-20)}>
          −20
        </Button>
        <Button size="large" className={styles.scorePenalty} onClick={() => onAdd(-40)}>
          −40
        </Button>
        <span className={styles.scoreEntryDivider} aria-hidden="true" />
        <div className={styles.scoreSubmitGroup}>
          <Input
            value={delta}
            onChange={(event) => {
              const value = event.target.value;
              if (/^[1-9]\d*$/.test(value) || value === '') {
                setDelta(value);
                setError('');
              }
            }}
            onKeyDown={(event) => {
              if ((event.key.length === 1 && !/\d/.test(event.key)) || (event.key === '0' && !delta))
                event.preventDefault();
            }}
            onPaste={(event) => {
              if (!/^\d+$/.test(event.clipboardData.getData('text'))) event.preventDefault();
            }}
            onPressEnter={submit}
            placeholder="Например, 22"
            type="text"
            inputMode="numeric"
            pattern="[1-9][0-9]*"
            size="large"
            className={`app-input ${styles.scoreInput}`}
            aria-label={`Очки за раздачу для ${playerName}`}
          />
          <Button
            type="primary"
            size="large"
            className={styles.scoreSubmitButton}
            icon={<EnterOutlined />}
            onClick={submit}
            aria-label={`Записать очки для ${playerName}`}
            title="Записать очки (Enter)"
          />
        </div>
      </div>
      {error && <span className={styles.inputError}>{error}</span>}
    </div>
  );
}
