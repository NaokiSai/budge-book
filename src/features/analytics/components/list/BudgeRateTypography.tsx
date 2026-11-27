import { styled } from '@mui/material/styles';
import Typography, { type TypographyProps } from '@mui/material/Typography';

type BudgeRateTypographyProps = TypographyProps & {
  color: string;
};

export const BudgeRateTypography = styled(Typography)<BudgeRateTypographyProps>(({ color }) => ({
  fontSize: 12,
  margin: '0px 0px 0px 8px',
  width: 60,
  textAlign: 'right',
  color,
  fontWeight: 600,
}));
