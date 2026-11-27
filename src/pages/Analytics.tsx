import { usePeriod } from '@cnxt/PeriodContext';
import { useTransactions } from '@cnxt/TransactionContext';
import { BudgeCategoryGroupList } from '@features/analytics/components/BudgeCategoryGroupList';
import { BudgeCategoryList } from '@features/analytics/components/BudgeCategoryList';
import { PieChart } from '@features/analytics/components/PieChart';
import { useTransactionAnalytics } from '@features/analytics/hooks/useTransactionAnalytics';
import { DatePickerGroup } from '@features/transactions/components/DatePickerGroup';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { PageContainer } from '@src/styledComponents/PageContainer2';
import { TotalAmount } from '@styledComponents/TotalAmount';
import { useState } from 'react';

export default function Analytics() {
  // コンテキストからデータや状態をもらう（ここでキャッシュされたデータを使う）
  const { selectedDate, setSelectedDate, setSelectedMonth } = usePeriod();
  const { data, isLoading, handleUpdateData, handleDeleteData } = useTransactions();
  const [selectedItemIndex, setSelectedItemIndex] = useState<number | null>(null);
  // ドロワーの開閉状態を管理
  const [open, setOpen] = useState(false);
  // コンテキストにある生データをフックに渡して、グラフ用の集計済みデータをもらう
  const { chartData, totalAmount, categoryGroups } = useTransactionAnalytics(data);

  const handleOpenDrawer = (index: number) => {
    setSelectedItemIndex(index);
    setOpen(true);
  };

  const handleCloseDrawer = () => {
    setSelectedItemIndex(null);
    setOpen(false);
  };

  return (
    <PageContainer>
      <Stack
        direction="column"
        sx={{ mt: 2, mx: 'auto', width: 'fit-content', alignItems: 'center' }}
      >
        <Stack sx={{ mx: 'auto' }}>
          <DatePickerGroup
            range="month"
            setSelectedDate={setSelectedMonth}
            initialDate={selectedDate}
          />
        </Stack>
        <PieChart loading={isLoading} chartData={chartData} />
        <TotalAmount loading={isLoading} amount={totalAmount} />
      </Stack>
      <Box sx={{ flexGrow: 1, overflow: 'auto', width: '100%' }}>
        <BudgeCategoryList
          isLoading={isLoading}
          categoryGroups={categoryGroups}
          onClick={handleOpenDrawer}
        />
        {/* 右側から出てくるドロワー */}
        {selectedItemIndex !== null && (
          <BudgeCategoryGroupList
            categoryGroups={categoryGroups[selectedItemIndex]}
            isLoading={isLoading}
            selectedDate={selectedDate}
            setSelectedDate={setSelectedDate}
            onUpdate={handleUpdateData}
            onDelete={handleDeleteData}
            onClose={handleCloseDrawer}
            isOpen={open}
          />
        )}
      </Box>
    </PageContainer>
  );
}
