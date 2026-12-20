import { ArrowLeftOutlined } from '@ant-design/icons';
import { Button } from 'antd';
import type { GameLayoutProps } from './GameLayout.types';
import styles from './GameLayout.module.css';

export function GameLayout({ onHome, children, className = '' }: GameLayoutProps) {
  return (
    <section className={`page-width ${styles.contentPage} ${className}`}>
      <div className={styles.gameHeading}>
        <Button icon={<ArrowLeftOutlined />} onClick={onHome}>
          На главный экран
        </Button>
      </div>
      {children}
    </section>
  );
}
