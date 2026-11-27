import type { ReactNode } from 'react';
import { PeriodProvider } from './PeriodContext';
import { TransactionProvider } from './TransactionContext';

export const DataProvider = ({ children }: { children: ReactNode }) => (
  <PeriodProvider>
    <TransactionProvider>{children}</TransactionProvider>
  </PeriodProvider>
);
