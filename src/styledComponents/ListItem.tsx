import MuiListItem from '@mui/material/ListItem';
import { styled } from '@mui/material/styles';
import { BASE_COLOR } from '@src/constants/color';

export const ListItem = styled(MuiListItem)({
  borderBottom: `1px solid ${BASE_COLOR.LIGHT_GLAY}`,
  padding: '8px 16px',
});
