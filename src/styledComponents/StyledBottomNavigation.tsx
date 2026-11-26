import BottomNavigation from '@mui/material/BottomNavigation';
import { styled } from '@mui/material/styles';
import { BASE_COLOR } from '@src/constants/color';

export const StyledBottomNavigation = styled(BottomNavigation)({
  overflow: 'visible',
  backgroundColor: BASE_COLOR.LIGHTER_GRAY,
  height: 64,
  '& .MuiBottomNavigationAction-root': {
    minWidth: 'auto',
    p: '3px 0',
    fontSize: '0.65rem',
    '&.Mui-selected': {
      fontSize: '0.65rem',
    },
  },
});
