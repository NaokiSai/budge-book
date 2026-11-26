import { styled } from '@mui/material/styles';
import Typography, { type TypographyProps } from '@mui/material/Typography';

type BudgeRateTypograhpyProps = TypographyProps & {
  color: string;
};

export const BudgeRateTypograhpy = styled(Typography)<BudgeRateTypograhpyProps>(({ color }) => ({
  fontSize: 12,
  margin: '0px 0px 0px 8px',
  width: 60,
  textAlign: 'right',
  color: color,
  fontWeight: 600,
}));
