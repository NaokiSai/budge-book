import { styled } from '@mui/material/styles';
import { BASE_COLOR } from '@src/constants/color';
import { Image } from '@src/styledComponents/Image';

export const BudgeCategoryImage = styled(Image)({
  width: 36,
  height: 36,
  backgroundColor: BASE_COLOR.LIGHTER_GRAY,
  borderRadius: 1,
  my: 'auto !important',
});
