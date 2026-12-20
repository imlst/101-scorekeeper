import { FrownOutlined } from '@ant-design/icons';
import { Button } from 'antd';
import { GameLayout } from '../../components/GameLayout/GameLayout';
import { PlayerResult } from './PlayerResult/PlayerResult';
import type { ResultPageProps } from './ResultPage.types';
import styles from './ResultPage.module.css';

export function ResultPage({ game, dispatch, onHome }: ResultPageProps) {
  const loser = game.players.find((player) => player.id === game.loserId);
  return (
    <GameLayout onHome={onHome} className={styles.resultPage}>
      <div className={`glass-panel ${styles.resultBanner}`}>
        <div className={styles.resultIcon}>
          <FrownOutlined />
        </div>
        <h1>{loser?.name ?? 'Игрок'} проигрывает</h1>
        <p>со счетом {loser?.score ?? '—'} очков</p>
        <div className={styles.resultActions}>
          <Button type="primary" size="large" onClick={() => dispatch({ type: 'restart-same-players' })}>
            Играть тем же составом
          </Button>
        </div>
      </div>
      <h2 className={styles.resultSectionHead}>Итоги партии</h2>
      <div className={styles.resultList}>
        {game.players.map((player) => (
          <PlayerResult
            key={player.id}
            player={player}
            events={game.events.filter((event) => event.playerId === player.id)}
            isLoser={player.id === game.loserId}
            onUndo={(eventId) => dispatch({ type: 'undo-score', eventId })}
          />
        ))}
      </div>
    </GameLayout>
  );
}
