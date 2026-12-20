import { Avatar } from '../../../components/Avatar/Avatar';
import { UndoScoreButton } from '../../../components/UndoScoreButton/UndoScoreButton';
import type { PlayerResultProps } from './PlayerResult.types';
import styles from './PlayerResult.module.css';

export function PlayerResult({ player, events, isLoser, onUndo }: PlayerResultProps) {
  return (
    <article className={`glass-panel ${isLoser ? styles.loser : styles.resultPlayer}`}>
      <div className={styles.resultPlayerTop}>
        <Avatar avatarId={player.avatarId} label={player.name} />
        <strong>{player.name}</strong>
        <div className={styles.finalScore}>
          {player.score}
          <span> очков</span>
        </div>
      </div>
      <div className={styles.resultTimeline}>
        {events.length ? (
          events.map((event, index) => {
            const delta = event.delta > 0 ? `+${event.delta}` : event.delta;
            const color = event.delta > 0 ? styles.timelinePositive : styles.timelineNegative;
            return (
              <span
                key={event.id}
                className={`${styles.timelineStep} ${color} ${event.reset ? styles.timelineReset : ''}`}
                title={`${delta} → ${event.scoreAfter}`}
              >
                {index + 1}. {delta}
                {event.reset ? ' ↺' : ''}
                <UndoScoreButton event={event} onUndo={onUndo} compact />
              </span>
            );
          })
        ) : (
          <span className="empty-history">Без записей счета</span>
        )}
      </div>
    </article>
  );
}
