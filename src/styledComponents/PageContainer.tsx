import Box, { type BoxProps } from '@mui/material/Box';
import { styled } from '@mui/material/styles';

export const PageContainer = styled((props: BoxProps) => <Box component="main" {...props} />)({
  height: '100vh',
  width: '100vw',
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
  position: 'relative',
});
