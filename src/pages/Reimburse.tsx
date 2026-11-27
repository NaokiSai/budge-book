// 立替金額表示

import noDataUrl from '@assets/NoData.webp';
import { usePeriod } from '@cnxt/PeriodContext';
import { useTransactions } from '@cnxt/TransactionContext';
import { useTransactionAnalytics } from '@features/reimburse/hooks/useTransactionAnalytics';
import { DatePickerGroup } from '@features/transactions/components/DatePickerGroup';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { BudgeList } from '@src/features/transactions/components/BudgeList';
import { MASTERS } from '@src/service/master';
import { PageContainer } from '@src/styledComponents/PageContainer2';
import { TotalAmount } from '@src/styledComponents/TotalAmount';
import { Image } from '@styledComponents/Image';

export default function Reimburse() {
  // コンテキストからデータや状態をもらう（ここでキャッシュされたデータを使う）
  const { selectedDate, setSelectedDate, setSelectedMonth } = usePeriod();
  const { data, isLoading, handleUpdateData, handleDeleteData } = useTransactions();

  // コンテキストにある生データをフックに渡して、グラフ用の集計済みデータをもらう
  const { payerReimburseTotalsGroup } = useTransactionAnalytics(data);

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
      </Stack>
      <Box sx={{ flexGrow: 1, overflow: 'auto', width: '100%' }}>
        {payerReimburseTotalsGroup.map((payerReimburseTotal) => (
          <Box key={payerReimburseTotal.paymentData.paymentPerson}>
            {isLoading ? (
              <Skeleton variant="text" sx={{ m: 2, mb: 0, fontSize: '2rem', width: 200 }} />
            ) : (
              <Typography variant="h6" gutterBottom sx={{ m: 2, mb: 0 }}>
                {MASTERS.getUserName(payerReimburseTotal.paymentData.paymentPerson)}立替の内訳
              </Typography>
            )}
            <Divider variant="middle" />
            <TotalAmount amount={payerReimburseTotal.paymentData.total} loading={isLoading} />
            <BudgeList
              entries={payerReimburseTotal.entries}
              isLoading={isLoading}
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
              onUpdate={handleUpdateData}
              onDelete={handleDeleteData}
            />
          </Box>
        ))}
        {isLoading && payerReimburseTotalsGroup.length === 0 && (
          <Skeleton variant="rounded" height={120} sx={{ m: 2 }} />
        )}
        {!isLoading && payerReimburseTotalsGroup.length === 0 && (
          <Box sx={{ width: 'fit-content', height: '100%', m: 'auto', display: 'flex' }}>
            <Image src={noDataUrl} alt="No data" />
          </Box>
        )}
      </Box>
    </PageContainer>
  );
}
