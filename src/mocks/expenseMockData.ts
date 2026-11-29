// import { MASTERS } from '../constants/masters';
// import {
//   MonthlyExpenseSummary,
//   PaymentCategoryId,
//   YearlyExpenseResponse,
// } from '../types/budget';

import { MASTERS } from '@src/service/master';
import type {
  MonthlyExpenseSummary,
  PaymentCategoryId,
  YearlyExpenseResponse,
} from '@src/type/budget';

const createEmptyExpenses = (): Record<PaymentCategoryId, number> => {
  const expenses = {} as Record<PaymentCategoryId, number>;
  for (const category of MASTERS.PAYMENT_CATEGORIES) {
    expenses[category.id as PaymentCategoryId] = 0;
  }
  return expenses;
};

export const MOCK_EXPENSE_2026: YearlyExpenseResponse = {
  year: 2026,
  data: Array.from({ length: 12 }, (_, idx): MonthlyExpenseSummary => {
    const month = idx + 1;
    const expenses = createEmptyExpenses();

    // ① 住まい（購入後に置き換わるベース原資）
    expenses.PCAT006 = 95000;

    // ② 固定費・準固定費（保険・通信費・光熱費・教育）
    expenses.PCAT012 = 12000; // 保険
    expenses.PCAT005 = 11000; // 通信費
    expenses.PCAT004 = [1, 2, 8, 12].includes(month) ? 24000 : 15000; // 光熱費(水道/ガス/電気)

    // ③ 日常の生活変動費（食費・日用品・赤ちゃん・交通費・医療費）
    expenses.PCAT001 = 58000 + (month % 3) * 4000; // 食費
    expenses.PCAT002 = 12000; // 日用品
    expenses.PCAT019 = 18000; // 赤ちゃん
    expenses.PCAT003 = 8000; // 交通費
    if (month === 3 || month === 9) expenses.PCAT014 = 6000; // 医療費

    // ④ 裁量・特別支出・未整理
    expenses.PCAT010 = 15000; // 交際費
    expenses.PCAT998 = 5000; // その他
    if (month === 5) expenses.PCAT013 = 45000; // 税金
    if (month === 8) expenses.PCAT018 = 85000; // 旅費
    if (month === 11) expenses.PCAT016 = 60000; // 設備

    return {
      year: 2026,
      month,
      expenses,
    };
  }),
};
