import Stack from '@mui/material/Stack';
import { ALPHA_COLOR } from '@src/constants/color';
import { FormAmount } from './forms/FormAmount';
import { FormCategory } from './forms/FormCategory';
import { FormIsAdvance } from './forms/FormIsAdvance';
import { FormMemo } from './forms/FormMemo';
import { FormPaymentMethod } from './forms/FormPaymentMethod';
import { FormPaymentPerson } from './forms/FormPaymentPerson';
import { FormPurchaseStore } from './forms/FormPurchaseStore';
import type {
  TransactionFormState,
  UpdateTransactionFormField,
} from '../hooks/useAddTransaction';

interface DataFormFieldsProps {
  formState: TransactionFormState;
  updateField: UpdateTransactionFormField;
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
