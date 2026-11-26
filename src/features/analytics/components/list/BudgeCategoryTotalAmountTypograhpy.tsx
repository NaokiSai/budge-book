import { styled } from '@mui/material/styles';
import Typography, { type TypographyProps } from '@mui/material/Typography';

type BudgeCategoryTotalAmountTypograhpyProps = TypographyProps & {
  color: string;
};

export const BudgeCategoryTotalAmountTypograhpy = styled(
  Typography
)<BudgeCategoryTotalAmountTypograhpyProps>(({ color }) => ({
  fontSize: 12,
  margin: '0px 0px 0px auto',
  color: color,
  fontWeight: 600,
}));
