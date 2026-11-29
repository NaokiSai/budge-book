import { YearlyStackedExpenseChart } from '@src/features/yearly-expenses/components/YearlyStackedExpenseChart';
import {
  type StackedExpenseChartPoint,
  toStackedExpenseData,
} from '@src/features/yearly-expenses/utils/budgetChartUtils';
import { fetchYearlyExpense } from '@src/service/expenseApi';
import { PageContainer } from '@src/styledComponents/PageContainer2';
import { useEffect, useState } from 'react';

export default function YearlyExpenses() {
  const [year, setYear] = useState(() => new Date().getFullYear());
  const [chartData, setChartData] = useState<StackedExpenseChartPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    setChartData([]);

    fetchYearlyExpense(year)
      .then((res) => {
        if (!active) return;
        setChartData(toStackedExpenseData(res.data));
      })
      .catch((fetchError: unknown) => {
        if (!active) return;
        setError(fetchError instanceof Error ? fetchError.message : String(fetchError));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [year]);

  const handleYearChange = (nextYear: number) => {
    setLoading(true);
    setError(null);
    setChartData([]);
    setYear(nextYear);
  };

  return (
    <PageContainer>
      <YearlyStackedExpenseChart
        year={year}
        onYearChange={handleYearChange}
        data={chartData}
        loading={loading}
        error={error}
      />
    </PageContainer>
  );
}
