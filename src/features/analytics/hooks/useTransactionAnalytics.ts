import { MASTERS } from '@service/master';
import type { CategoryGroup, ChartDataCategoryTotals, DataEntry } from '@type/type';
import { groupTransactions } from '@features/shared/groupTransactions';
import { useMemo } from 'react';

export const useTransactionAnalytics = (transactions: DataEntry[]) => {
  return useMemo(() => {
    if (!transactions || transactions.length === 0) {
      return { chartData: [], categoryGroups: [], totalAmount: 0 };
    }

    const groups = groupTransactions(transactions, (entry) => entry.category);
    const calculatedTotal = groups.reduce((sum, group) => sum + group.total, 0);

    const temp: ChartDataCategoryTotals[] = groups.map((group) => ({
      catid: group.key,
      value: group.total,
      label: MASTERS.getPaymentCategoryName(group.key),
      rate: calculatedTotal > 0 ? (group.total / calculatedTotal) * 100 : 0,
    }));

    const sortedChartData = [...temp].sort((a, b) => (b.rate as number) - (a.rate as number));

    const categoryGroups: CategoryGroup[] = sortedChartData.map((item) => ({
      chartData: {
        catid: item.catid,
        label: item.label,
        value: item.value,
        rate: item.rate ?? 0,
      },
      entries: groups.find((group) => group.key === item.catid)?.entries || [],
    }));

    return {
      chartData: sortedChartData, // グラフ用データ
      categoryGroups, // ★ カテゴリごとの配列データ（UIでループして回しやすい！）
      totalAmount: calculatedTotal, // 総額
    };
  }, [transactions]);
};
