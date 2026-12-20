import { useState } from 'react';
import { useSavedGame } from '../game/useSavedGame';
import { HomePage } from '../pages/HomePage/HomePage';
import { SetupPage } from '../pages/SetupPage/SetupPage';
import { PlayingPage } from '../pages/PlayingPage/PlayingPage';
import { ResultPage } from '../pages/ResultPage/ResultPage';
import styles from './App.module.css';

export default function App() {
  const { game, dispatch } = useSavedGame();
  const [showHome, setShowHome] = useState(true);
  const onHome = () => setShowHome(true);

  function startNewGame() {
    dispatch({ type: 'start-new' });
    setShowHome(false);
  }

  function renderPage() {
    if (showHome || !game) {
      return (
        <HomePage
          savedStatus={game?.status}
          onNewGame={startNewGame}
          onContinue={() => setShowHome(false)}
        />
      );
    }
    switch (game.status) {
      case 'setup':
        return <SetupPage players={game.players} dispatch={dispatch} onHome={onHome} />;
      case 'playing':
        return <PlayingPage game={game} dispatch={dispatch} onHome={onHome} />;
      case 'finished':
        return <ResultPage game={game} dispatch={dispatch} onHome={onHome} />;
    }
  }

  return (
    <main className={styles.appShell}>
      <div className={styles.ambientOne} />
      <div className={styles.ambientTwo} />
      {renderPage()}
      <p className={styles.saveNote}>
        Вы всегда можете закрыть страницу — данные сохраняются на устройстве.
      </p>
    </main>
  );
}
