import styles from './GamePreview.module.css';

const exampleScores = [
  { delta: 22, total: 22 },
  { delta: 13, total: 35 },
  { delta: 32, total: 67 },
];

export function GamePreview() {
  return (
    <div className={styles.heroCardWrap} aria-hidden="true">
      <img
        className={styles.heroCardsImage}
        src={`${import.meta.env.BASE_URL}images/playing-cards.png`}
        alt="Стопка карт: сверху семёрка червей, под ней туз червей"
      />
      <div className={`glass-panel ${styles.floatingScore}`}>
        <strong>Игрок №1</strong>
        <div className={styles.title}>История счета</div>
        <ul>
          {exampleScores.map(({ delta, total }) => (
            <li key={total}>
              <span>+{delta}</span>
              <span>→</span>
              <strong>{total}</strong>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
