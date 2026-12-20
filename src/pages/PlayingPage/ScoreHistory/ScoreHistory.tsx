import { useEffect, useRef } from 'react';
import { UndoScoreButton } from '../../../components/UndoScoreButton/UndoScoreButton';
import type { ScoreHistoryProps } from './ScoreHistory.types';
import styles from './ScoreHistory.module.css';

export function ScoreHistory({ events, onUndo }: ScoreHistoryProps) {
  const historyRef = useRef<HTMLUListElement>(null);
  useEffect(() => {
    historyRef.current?.scrollTo({ top: historyRef.current.scrollHeight });
  }, [events.length]);

  return (
    <div className={styles.historyBlock}>
      <div className={styles.historyTitle}>
        <span>История счета</span>
        <span>
          {events.length} {events.length === 1 ? 'запись' : 'записей'}
        </span>
      </div>
      {events.length === 0 ? (
        <div className="empty-history">Здесь появятся очки</div>
      ) : (
        <ul className={styles.historyList} ref={historyRef}>
          {events.map((event) => (
            <li className={styles.historyItem} key={event.id}>
              <span className={event.delta > 0 ? styles.positive : styles.negative}>
                {event.delta > 0 ? '+' : ''}
                {event.delta}
              </span>
              <span className={styles.historyArrow}>→</span>
              <strong>{event.scoreAfter}</strong>
              <span className={styles.historyEvent}>{event.reset ? 'обнуление' : ''}</span>
              <UndoScoreButton event={event} onUndo={onUndo} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
