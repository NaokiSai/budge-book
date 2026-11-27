import { usePeriod } from '@cnxt/PeriodContext';
import { useTransactions } from '@cnxt/TransactionContext';
import { BudgeList } from '@features/transactions/components/BudgeList';
import { DateCalendar } from '@features/transactions/components/DateCalendar';
import { useFilteredTransactions } from '@src/features/transactions/hooks/useFilteredTransactions';
import { TotalAmount } from '@styledComponents/TotalAmount';
import type { Dayjs } from 'dayjs';
import React from 'react';

function Home() {
  const { selectedDate, setSelectedDate, setSelectedMonth } = usePeriod();
  const { data, isLoading, handleUpdateData, handleDeleteData } = useTransactions();

  // コンテキストから得た dataCtx と selectedDateCtx を純粋な計算フックに渡す
  const {
    filteredEntries, // 選択日に一致する明細リスト（BudgeListへ渡す用）
    totalAmount, // 選択日の合計金額
    highlightedDays, // カレンダーのハイライト用配列
  } = useFilteredTransactions({
    data,
    selectedDate,
  });

  const handleDateChange = (newValue: Dayjs | null) => {
    if (newValue && newValue.isValid()) {
      setSelectedDate(newValue);
    }
  };

  const handleMonthChange = (month: Dayjs) => {
    setSelectedMonth(month);

    setSelectedDate(month.date(1));
  };

  return (
    <React.Fragment>
      <DateCalendar
        loading={isLoading}
        value={selectedDate}
        onChange={handleDateChange}
        onMonthChange={handleMonthChange}
        highlightedDays={highlightedDays}
      />
      <TotalAmount loading={isLoading} amount={totalAmount} />
      <BudgeList
        entries={filteredEntries}
        isLoading={isLoading}
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
        onUpdate={handleUpdateData}
        onDelete={handleDeleteData}
      />
    </React.Fragment>
  );
}

export default Home;
