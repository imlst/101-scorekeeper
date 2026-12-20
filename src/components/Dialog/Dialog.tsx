import { useId } from 'react';
import type { DialogProps } from './Dialog.types';
import styles from './Dialog.module.css';

export function Dialog({ title, onClose, children, className = '', headerAction }: DialogProps) {
  const titleId = useId();
  return (
    <div className={styles.backdrop} role="presentation" onMouseDown={onClose}>
      <section
        className={`glass-panel ${styles.dialog} ${className}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header className={styles.header}>
          <h2 id={titleId}>{title}</h2>
          {headerAction}
        </header>
        {children}
      </section>
    </div>
  );
}
