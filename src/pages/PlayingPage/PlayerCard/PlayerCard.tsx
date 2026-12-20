import { Avatar } from '../../../components/Avatar/Avatar';
import { SCORE_LIMIT } from '../../../game/scoring';
import { ScoreEntry } from '../ScoreEntry/ScoreEntry';
import { ScoreHistory } from '../ScoreHistory/ScoreHistory';
import type { PlayerCardProps } from './PlayerCard.types';
import styles from './PlayerCard.module.css';

export function PlayerCard({ player, events, onAdd, onUndo }: PlayerCardProps) {
  const score = Math.abs(player.score);
  const progress = Math.min(score / SCORE_LIMIT, 1) * 100;
  return (
    <article className={`glass-panel ${styles.playerCard}`}>
      <div className={styles.playerCardHead}>
        <Avatar avatarId={player.avatarId} label={player.name} />
        <strong>{player.name}</strong>
      </div>
      <div className={score >= 80 ? styles.scoreWarning : styles.scoreValue}>
        {player.score}
        <span> очков</span>
      </div>
      <div className={styles.scoreMeter}>
        <span style={{ width: `${progress}%` }} />
      </div>
      <ScoreEntry playerName={player.name} onAdd={onAdd} />
      <ScoreHistory events={events} onUndo={onUndo} />
    </article>
  );
}
