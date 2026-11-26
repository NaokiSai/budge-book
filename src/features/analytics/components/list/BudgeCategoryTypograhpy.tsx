import { styled } from '@mui/material/styles';
import Typography, { type TypographyProps } from '@mui/material/Typography';

type BudgeCategoryTypograhpyProps = TypographyProps & {
  color: string;
};

export const BudgeCategoryTypograhpy = styled(Typography)<BudgeCategoryTypograhpyProps>(
  ({ color }) => ({
    fontSize: 12,
    margin: '0px auto 0px 8px',
    color,
    fontWeight: 600,
  })
);
