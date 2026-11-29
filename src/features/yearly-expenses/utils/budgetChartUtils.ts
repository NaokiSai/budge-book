// src/features/yearly-expenses/utils/budgetChartUtils.ts
// import { MASTERS } from '../constants/masters';
// import { MonthlyExpenseSummary, PaymentCategoryId } from '../types/budget';

import { MASTERS } from '@src/service/master';
import type { MonthlyExpenseSummary, PaymentCategoryId } from '@src/type/budget';

export type ExpenseGroupKey = 'housing' | 'fixed' | 'living' | 'special';

export interface ExpenseGroupMeta {
  key: ExpenseGroupKey;
  title: string;
  color: string;
  categoryIds: readonly PaymentCategoryId[];
}

/**
 * 住宅購入の判断向けに21カテゴリを4層へ集約した定義
 * series の並び順（下層 → 上層）と内訳表示の基準として利用する
 */
export const EXPENSE_GROUP_META: readonly ExpenseGroupMeta[] = [
  {
    key: 'housing',
    title: '① 住まい',
    color: '#395D43',
    categoryIds: ['PCAT006'],
  },
  {
    key: 'fixed',
    title: '② 固定費・準固定費',
    color: '#5A8268',
    categoryIds: ['PCAT012', 'PCAT005', 'PCAT004', 'PCAT015'],
  },
  {
    key: 'living',
    title: '③ 日常の生活変動費',
    color: '#F8D67C',
    categoryIds: ['PCAT001', 'PCAT002', 'PCAT019', 'PCAT003', 'PCAT014'],
  },
  {
    key: 'special',
    title: '④ 裁量・特別支出・未整理',
    color: '#D86C40',
    categoryIds: [
      'PCAT008',
      'PCAT018',
      'PCAT016',
      'PCAT013',
      'PCAT010',
      'PCAT007',
      'PCAT009',
      'PCAT011',
      'PCAT017',
      'PCAT998',
      'PCAT999',
    ],
  },
] as const;

export interface StackedExpenseChartPoint {
  year: number;
  month: number;
  label: string;
  housing: number;
  fixed: number;
  living: number;
  special: number;
  total: number;
}

export interface MonthlyPieChartItem {
  id: PaymentCategoryId;
  label: string;
  value: number;
}

const sumByIds = (
  expenses: Record<PaymentCategoryId, number>,
  ids: readonly PaymentCategoryId[]
): number => {
  return ids.reduce((acc, id) => acc + (expenses[id] ?? 0), 0);
};

/**
 * グループ定義から表示用のカテゴリ名配列を取得する
 */
export const getGroupCategoryNames = (categoryIds: readonly PaymentCategoryId[]): string[] => {
  return categoryIds.map((id) => MASTERS.getPaymentCategoryName(id));
};

/**
 * グループ定義から区切り文字つきの内訳文字列を生成する
 */
export const formatGroupCategoryList = (
  categoryIds: readonly PaymentCategoryId[],
  separator = ' / '
): string => {
  return getGroupCategoryNames(categoryIds).join(separator);
};

/**
 * 年間支出データを4グループ積み上げ縦棒グラフ用データへ変換する
 */
export function toStackedExpenseData(
  summaries: readonly MonthlyExpenseSummary[]
): StackedExpenseChartPoint[] {
  return summaries.map((item) => {
    const housing = sumByIds(item.expenses, EXPENSE_GROUP_META[0].categoryIds);
    const fixed = sumByIds(item.expenses, EXPENSE_GROUP_META[1].categoryIds);
    const living = sumByIds(item.expenses, EXPENSE_GROUP_META[2].categoryIds);
    const special = sumByIds(item.expenses, EXPENSE_GROUP_META[3].categoryIds);

    return {
      year: item.year,
      month: item.month,
      label: `${item.month}月`,
      housing,
      fixed,
      living,
      special,
      total: housing + fixed + living + special,
    };
  });
}

/**
 * 特定月の21カテゴリ内訳を円グラフ用データへ変換する
 * @param excludeZero 0円のカテゴリを除外するかどうか（デフォルト: true）
 */
export function toMonthlyPieData(
  summary: MonthlyExpenseSummary | undefined,
  excludeZero = true
): MonthlyPieChartItem[] {
  if (!summary) return [];

  return MASTERS.PAYMENT_CATEGORIES.flatMap((category) => {
    const id = category.id as PaymentCategoryId;
    const value = summary.expenses[id] ?? 0;

    if (excludeZero && value <= 0) {
      return [];
    }

    return [
      {
        id,
        label: MASTERS.getPaymentCategoryName(id),
        value,
      },
    ];
  });
}
