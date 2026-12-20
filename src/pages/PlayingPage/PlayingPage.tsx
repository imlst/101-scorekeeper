import { Alert } from 'antd';
import { GameLayout } from '../../components/GameLayout/GameLayout';
import { PlayerCard } from './PlayerCard/PlayerCard';
import type { PlayingPageProps } from './PlayingPage.types';
import styles from './PlayingPage.module.css';

export function PlayingPage({ game, dispatch, onHome }: PlayingPageProps) {
  const latestEvent = game.events.at(-1);
  const name = game.players.find((player) => player.id === latestEvent?.playerId)?.name ?? 'Игрок';

  return (
    <GameLayout onHome={onHome}>
      {latestEvent?.reset && (
        <Alert
          className={styles.gameAlert}
          type="success"
          showIcon
          message={`${name} дошел до ${latestEvent.rawScore} очков – счет обнулен.`}
        />
      )}
      <div className={styles.scoreGrid}>
        {game.players.map((player) => (
          <PlayerCard
            key={player.id}
            player={player}
            events={game.events.filter((event) => event.playerId === player.id)}
            onAdd={(delta) => dispatch({ type: 'add-score', playerId: player.id, delta })}
            onUndo={(eventId) => dispatch({ type: 'undo-score', eventId })}
          />
        ))}
      </div>
    </GameLayout>
  );
}
