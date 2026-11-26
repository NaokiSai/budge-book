import MuiButton from '@mui/material/Button';
import { styled } from '@mui/material/styles';
import { BASE_COLOR } from '@src/constants/color';

export const Button = styled(MuiButton)({
  textTransform: 'none',
  backgroundColor: BASE_COLOR.WARM_GOLD,
  color: BASE_COLOR.DARK_ESPRESSO,
});
