import { styled } from '@mui/material/styles';
import Typography, { type TypographyProps } from '@mui/material/Typography';

type BudgeCategoryTotalAmountTypographyProps = TypographyProps & {
  color: string;
};

export const BudgeCategoryTotalAmountTypography = styled(
  Typography
)<
  BudgeCategoryTotalAmountTypographyProps
>(({ color }) => ({
  fontSize: 12,
  margin: '0px 0px 0px auto',
  color,
  fontWeight: 600,
}));
