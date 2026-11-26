import { styled } from '@mui/material/styles';
import TextField, { type TextFieldProps } from '@mui/material/TextField';

export const StyledTextField = styled((props: TextFieldProps) => (
  <TextField size="small" {...props} />
))({
  width: 200,
  ml: 'auto',
});
