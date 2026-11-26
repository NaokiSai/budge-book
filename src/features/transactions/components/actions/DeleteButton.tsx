import DeleteIcon from '@mui/icons-material/Delete';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

import type { DataEntry } from '@type/type';
import { SwipeAction } from 'react-swipeable-list';
import 'react-swipeable-list/dist/styles.css'; // スタイルを忘れずにインポート
import '@css/BudgeList.css';
import { BASE_COLOR } from '@src/constants/color';

const StyledStack = styled(Stack)({
  backgroundColor: BASE_COLOR.VERMILION,
  display: 'flex',
  alignItems: 'center',
  padding: '3px 0px',
  maxWidth: 64,
  minWidth: 64,
  height: '100%',
  color: 'white',
  cursor: 'pointer',
  justifyContent: 'center',
  marginLeft: 1,
});

interface DeleteButtonProps {
  data: DataEntry;
  onDelete: (data: DataEntry) => void; // ★ 外からハンドラを注入できるようにする
}

export const DeleteButton = ({ data, onDelete }: DeleteButtonProps) => (
  <SwipeAction onClick={() => onDelete(data)}>
    <StyledStack>
      <DeleteIcon />
      <Typography variant="button" sx={{ fontSize: 12 }}>
        削除
      </Typography>
    </StyledStack>
  </SwipeAction>
);
