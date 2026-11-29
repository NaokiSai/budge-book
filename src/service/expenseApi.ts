import { MASTERS } from '@src/service/master';
import type { YearlyExpenseResponse } from '@src/type/budget';
import { MOCK_EXPENSE_2026 } from '../mocks/expenseMockData';
import { gasClient } from './api';
import { checkAuth } from './auth';

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

export async function fetchYearlyExpense(year: number): Promise<YearlyExpenseResponse> {
  if (USE_MOCK) {
    // ローディング状態のUI確認用にわずかな遅延を入れる
    await new Promise((resolve) => setTimeout(resolve, 300));
    return {
      ...MOCK_EXPENSE_2026,
      year,
      data: MOCK_EXPENSE_2026.data.map((item) => ({ ...item, year })),
    };
  }

  const auth = await checkAuth(true);
  if (!auth.ok) {
    throw new Error(auth.response.message);
  }

  const response = await gasClient.fetchYearlySummary(auth.idToken, year, Date.now());
  if (response.status === 'error') {
    if (response.httpCode === 404) {
      return { year, data: [] };
    }
    throw new Error(response.message);
  }

  if (!response.data || response.data.year !== year || !Array.isArray(response.data.months)) {
    throw new Error('GAS returned an invalid yearly summary.');
  }

  const categoryIds = new Set<string>(MASTERS.PAYMENT_CATEGORIES.map(({ id }) => id));
  const data = response.data.months.map(({ month, categories }) => {
    if (!Number.isInteger(month) || month < 1 || month > 12 || !Array.isArray(categories)) {
      throw new Error('GAS returned an invalid month in the yearly summary.');
    }

    const expenses = {} as YearlyExpenseResponse['data'][number]['expenses'];
    for (const { id } of MASTERS.PAYMENT_CATEGORIES) {
      expenses[id] = 0;
    }

    for (const { categoryId, amount } of categories) {
      if (!categoryIds.has(categoryId)) continue;
      if (!Number.isFinite(amount)) {
        throw new Error(`GAS returned an invalid expense amount for category: ${categoryId}`);
      }
      expenses[categoryId as keyof typeof expenses] += amount;
    }

    return { year, month, expenses };
  });

  return { year, data };
}
