import type { DataEntry } from '@type/type';

export type TransactionGroup = {
  key: string;
  total: number;
  entries: DataEntry[];
};

export const groupTransactions = (
  transactions: readonly DataEntry[],
  getKey: (entry: DataEntry) => string,
  predicate: (entry: DataEntry) => boolean = () => true
): TransactionGroup[] => {
  const totals = new Map<string, TransactionGroup>();

  transactions.forEach((entry) => {
    if (!predicate(entry)) return;

    const key = getKey(entry);
    if (!key) return;

    const amount = Number(entry.amount || 0);
    const existing = totals.get(key);

    if (existing) {
      existing.total += amount;
      existing.entries.push(entry);
    } else {
      totals.set(key, { key, total: amount, entries: [entry] });
    }
  });

  return [...totals.values()];
};
