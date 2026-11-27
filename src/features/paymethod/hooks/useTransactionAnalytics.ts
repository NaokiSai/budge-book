import type { DataEntry, DataPaymentMethodTotals, PaymentMethodTotalsGroup } from '@type/type';
import { groupTransactions } from '@features/shared/groupTransactions';
import { useMemo } from 'react';

export const useTransactionAnalytics = (transactions: DataEntry[]) => {
  return useMemo(() => {
    if (!transactions || transactions.length === 0) {
      return { paymentMethodTotalsGroup: [] };
    }

    const groups = groupTransactions(transactions, (entry) => entry.paymentMethod);
    const paymentMethodTotalsGroup: PaymentMethodTotalsGroup[] = groups.map((group) => ({
      paymentData: {
        paymentMethod: group.key,
        total: group.total,
      } satisfies DataPaymentMethodTotals,
      entries: group.entries,
    }));

    return {
      paymentMethodTotalsGroup, // ★ カテゴリごとの配列データ（UIでループして回しやすい！）
    };
  }, [transactions]);
};
