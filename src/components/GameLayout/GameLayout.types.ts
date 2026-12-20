import type { ReactNode } from 'react';

export interface GameLayoutProps {
  onHome: () => void;
  children: ReactNode;
  className?: string;
}
