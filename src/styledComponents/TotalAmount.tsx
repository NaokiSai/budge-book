import Typography from '@mui/material/Typography';
import React from 'react';
import { TotalAmountBackground } from './TotalAmountBackground';
import { TotalAmountSkeleton } from './TotalAmountSkeleton';

type TotalAmountProps = {
  loading: boolean;
  amount: number;
};

/**
 * TotalAmount
 * @param props
 * @returns
 */
export const TotalAmount = (props: TotalAmountProps) => {
  const { loading = false, amount = 0 } = props;

  return (
    <React.Fragment>
      <TotalAmountBackground sx={{ m: 2, mb: 0, p: 1 }}>
        {!loading ? (
          <Typography sx={{ fontSize: 16, fontWeight: 600 }} align="center">
            合計金額 : {Number(amount).toLocaleString()}円
          </Typography>
        ) : (
          <TotalAmountSkeleton variant="text" sx={{ p: 0.5, mx: 'auto', width: 300 }} />
        )}
      </TotalAmountBackground>
    </React.Fragment>
  );
};
