import { useState } from 'react';
import { CheckOutlined, UserAddOutlined } from '@ant-design/icons';
import { Alert, Button } from 'antd';
import { GameLayout } from '../../components/GameLayout/GameLayout';
import { MAX_PLAYERS, MIN_PLAYERS } from '../../game/createGame';
import { PlayerRow } from './PlayerRow/PlayerRow';
import { AvatarPicker } from './AvatarPicker/AvatarPicker';
import type { SetupPageProps } from './SetupPage.types';
import styles from './SetupPage.module.css';

export function SetupPage({ players, dispatch, onHome }: SetupPageProps) {
  const [pickerId, setPickerId] = useState<string | null>(null);
  const selectedPlayer = players.find((player) => player.id === pickerId);
  const names = players.map((player) => player.name.trim().toLocaleLowerCase()).filter(Boolean);
  const uniqueNames = new Set(names).size === names.length;
  const canStart = names.length === players.length && uniqueNames;

  return (
    <GameLayout onHome={onHome}>
      <div className={styles.sectionHeading}>
        <div>
          <span className={styles.eyebrow}>Подготовка к игре</span>
          <h1>Кто за столом?</h1>
        </div>
        <div className={styles.playerCount}>
          {players.length}
          <span> / {MAX_PLAYERS}</span>
        </div>
      </div>
      <div className={`glass-panel ${styles.setupCard}`}>
        <div className={styles.setupList}>
          {players.map((player, index) => (
            <PlayerRow
              key={player.id}
              player={player}
              number={index + 1}
              otherNames={players.filter((item) => item.id !== player.id).map((item) => item.name)}
              onNameChange={(name) => dispatch({ type: 'set-player-name', id: player.id, name })}
              onPickAvatar={() => setPickerId(player.id)}
              onRemove={
                players.length > MIN_PLAYERS
                  ? () => dispatch({ type: 'remove-player', id: player.id })
                  : undefined
              }
            />
          ))}
        </div>
        <Button
          className={styles.addPlayerButton}
          icon={<UserAddOutlined />}
          disabled={players.length >= MAX_PLAYERS}
          onClick={() => dispatch({ type: 'add-player' })}
        >
          Добавить игрока
        </Button>
        {!uniqueNames && <Alert type="warning" showIcon message="Имена игроков должны отличаться" />}
        <Button
          type="primary"
          size="large"
          block
          disabled={!canStart}
          icon={<CheckOutlined />}
          onClick={() => dispatch({ type: 'start-game' })}
        >
          Начать партию
        </Button>
      </div>
      {selectedPlayer && (
        <AvatarPicker
          selected={selectedPlayer.avatarId}
          onClose={() => setPickerId(null)}
          onSelect={(avatarId) => {
            dispatch({ type: 'set-player-avatar', id: selectedPlayer.id, avatarId });
            setPickerId(null);
          }}
        />
      )}
    </GameLayout>
  );
}
