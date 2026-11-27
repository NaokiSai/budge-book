// src/features/transactions/hooks/useAddTransaction.ts

import type { DataEntry } from '@type/type';
import dayjs from 'dayjs';
import { useCallback, useState } from 'react';

export type TransactionFormState = {
  amount: string | number;
  paymentPerson: string;
  category: string;
  paymentMethod: string;
  isAdvance: string;
  purchaseStore: string;
  memo: string;
};

const INITIAL_FORM_STATE: TransactionFormState = {
  amount: '',
  paymentPerson: '',
  category: '',
  paymentMethod: '',
  isAdvance: '',
  purchaseStore: '',
  memo: '',
};

export type UpdateTransactionFormField = <K extends keyof TransactionFormState>(
  field: K
) => (value: TransactionFormState[K]) => void;

interface UseAddTransactionProps {
  selectedDateCtx: dayjs.Dayjs | undefined;
  // コンテキストから提供される新規追加用関数を受け取る（成功時に true を返す想定）
  onSave: (payload: DataEntry) => Promise<boolean | undefined>;
}

export const useAddTransaction = ({ selectedDateCtx, onSave }: UseAddTransactionProps) => {
  const [formState, setFormState] = useState(INITIAL_FORM_STATE);

  const updateField: UpdateTransactionFormField = useCallback(
    <K extends keyof TransactionFormState>(field: K) =>
      (value: TransactionFormState[K]) => {
        setFormState((prev) => ({ ...prev, [field]: value }));
      },
    []
  );

  const handleSave = async () => {
    const id = dayjs().format('YYYYMMDDHHmmss');
    const dateStr = selectedDateCtx?.format('YYYY-MM-DD') ?? '2000-01-01';

    const payload: DataEntry = {
      id,
      date: dateStr,
      amount: formState.amount,
      paymentPerson: formState.paymentPerson,
      category: formState.category,
      paymentMethod: formState.paymentMethod,
      isAdvancePayment: formState.isAdvance,
      shop: formState.purchaseStore,
      memo: formState.memo,
    };

    // コンテキスト側の保存処理を呼び出す
    const success = await onSave(payload);

    // 正常に保存・追加が成功したときだけフォームを初期状態に戻す
    if (success) {
      setFormState(INITIAL_FORM_STATE);
    }
  };

  return {
    formState,
    updateField,
    handleSave,
  };
};
