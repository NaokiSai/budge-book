import { styled } from '@mui/material/styles';
import Typography, { type TypographyProps } from '@mui/material/Typography';

type BudgeCategoryTypographyProps = TypographyProps & {
  color: string;
};

export const BudgeCategoryTypography = styled(Typography)<BudgeCategoryTypographyProps>(
  ({ color }) => ({
    fontSize: 12,
    margin: '0px auto 0px 8px',
    color,
    fontWeight: 600,
  })
);
