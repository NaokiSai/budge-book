import type { DataEntry, DataPayerReimburseTotals, PayerReimburseTotalsGroup } from '@type/type';
import { groupTransactions } from '@features/shared/groupTransactions';
import { useMemo } from 'react';

export const useTransactionAnalytics = (transactions: DataEntry[]) => {
  return useMemo(() => {
    if (!transactions || transactions.length === 0) {
      return { payerReimburseTotalsGroup: [] };
    }

    const groups = groupTransactions(
      transactions,
      (entry) => entry.paymentPerson,
      (entry) => !entry.isAdvancePayment.includes('PISADV001')
    );
    const payerReimburseTotalsGroup: PayerReimburseTotalsGroup[] = groups.map((group) => ({
      paymentData: {
        paymentPerson: group.key,
        total: group.total,
      } satisfies DataPayerReimburseTotals,
      entries: group.entries,
    }));

    return {
      payerReimburseTotalsGroup, // ★ カテゴリごとの配列データ（UIでループして回しやすい！）
    };
  }, [transactions]);
};
