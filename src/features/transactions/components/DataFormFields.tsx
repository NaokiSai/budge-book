import Stack from '@mui/material/Stack';
import { ALPHA_COLOR } from '@src/constants/color';
import { FormAmount } from './forms/FormAmount';
import { FormCategory } from './forms/FormCategory';
import { FormIsAdvance } from './forms/FormIsAdvance';
import { FormMemo } from './forms/FormMemo';
import { FormPaymentMethod } from './forms/FormPaymentMethod';
import { FormPaymentPerson } from './forms/FormPaymentPerson';
import { FormPurchaseStore } from './forms/FormPurchaseStore';

// 1. formState の型を定義（anyを避ける場合）
interface FormState {
  amount: string | number;
  paymentPerson: string;
  category: string;
  paymentMethod: string;
  isAdvance: string;
  purchaseStore: string;
  memo: string;
}

interface DataFormFieldsProps {
  formState: FormState;
  // 2. 引数 field が FormState のキーであることを明示
  updateField: (field: keyof FormState) => (value: FormState[keyof FormState]) => void;
}

export const DataFormFields = ({ formState, updateField }: DataFormFieldsProps) => {
  return (
    <Stack
      spacing={1}
      sx={{
        border: `1px solid ${ALPHA_COLOR.BLACK_10}`,
        borderRadius: 2,
        p: 2,
      }}
    >
      <FormAmount amount={formState.amount} setAmount={updateField('amount')} />
      <FormPaymentPerson
        paymentPerson={formState.paymentPerson}
        setPaymentPerson={updateField('paymentPerson')}
      />
      <FormCategory category={formState.category} setCategory={updateField('category')} />
      <FormPaymentMethod
        paymentMethod={formState.paymentMethod}
        setPaymentMethod={updateField('paymentMethod')}
      />
      <FormIsAdvance isAdvance={formState.isAdvance} setIsAdvance={updateField('isAdvance')} />
      <FormPurchaseStore
        purchaseStore={formState.purchaseStore}
        setPurchaseStore={updateField('purchaseStore')}
      />
      <FormMemo memo={formState.memo} setMemo={updateField('memo')} />
    </Stack>
  );
};
