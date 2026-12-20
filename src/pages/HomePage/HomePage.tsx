import { useState } from 'react';
import { ClockCircleOutlined } from '@ant-design/icons';
import { Button } from 'antd';
import { NewGameDialog } from './NewGameDialog/NewGameDialog';
import { GamePreview } from './GamePreview/GamePreview';
import type { HomePageProps } from './HomePage.types';
import styles from './HomePage.module.css';

const continueLabels = {
  setup: 'Продолжить настройку',
  playing: 'Продолжить игру',
  finished: 'Посмотреть результат',
};

export function HomePage({ savedStatus, onNewGame, onContinue }: HomePageProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);

  function beginNew() {
    if (savedStatus === 'playing') setConfirmOpen(true);
    else onNewGame();
  }

  return (
    <>
      <section className={`page-width ${styles.homeScreen}`}>
        <div className={styles.heroCopy}>
          <h1>
            Калькулятор
            <br />
            <span>для игры 101</span>
          </h1>
          <p>Автоматический подсчет очков и история партии</p>
          <div className={styles.homeActions}>
            <Button type="primary" size="large" onClick={beginNew}>
              Новая игра
            </Button>
            {savedStatus && (
              <Button size="large" icon={<ClockCircleOutlined />} onClick={onContinue}>
                {continueLabels[savedStatus]}
              </Button>
            )}
          </div>
        </div>
        <GamePreview />
      </section>
      {confirmOpen && <NewGameDialog onClose={() => setConfirmOpen(false)} onConfirm={onNewGame} />}
    </>
  );
}
