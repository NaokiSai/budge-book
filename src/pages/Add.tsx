import { usePeriod } from '@cnxt/PeriodContext';
import { useTransactions } from '@cnxt/TransactionContext';
import { DataFormFields } from '@features/transactions/components/DataFormFields';
import { DatePickerGroup } from '@features/transactions/components/DatePickerGroup';
import { useAddTransaction } from '@features/transactions/hooks/useAddTransaction';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { Button } from '@src/styledComponents/Button';

export default function Add() {
  const { selectedDate, setSelectedDate } = usePeriod();
  const { isLoading, handleAddData } = useTransactions();

  // フックには必要な変数・関数だけを渡す
  const { formState, updateField, handleSave } = useAddTransaction({
    selectedDateCtx: selectedDate,
    onSave: handleAddData, // コンテキストの追加関数を渡す,
  });

  return (
    <Stack sx={{ mx: 'auto', pt: 2 }}>
      <Stack direction="column" spacing={1} sx={{ width: 'fit-content', mx: 'auto' }}>
        <Box sx={{ mb: 1 }}>
          <DatePickerGroup setSelectedDate={setSelectedDate} initialDate={selectedDate} />
        </Box>
        <DataFormFields
          formState={formState}
          updateField={updateField}
        />
      </Stack>

      <Button
        variant="contained"
        loading={isLoading}
        sx={{ width: 100, ml: 'auto', mt: 2 }}
        onClick={handleSave}
      >
        追加
      </Button>
    </Stack>
  );
}
