// src/types/budget.ts
// import { MASTERS } from '../constants/masters';

import type { MASTERS } from '@src/service/master';

export type PaymentCategoryId = (typeof MASTERS.PAYMENT_CATEGORIES)[number]['id'];

export interface MonthlyExpenseSummary {
  year: number;
  month: number; // 1 ~ 12
  expenses: Record<PaymentCategoryId, number>;
}

export interface YearlyExpenseResponse {
  year: number;
  data: MonthlyExpenseSummary[];
}
