import Box from '@mui/material/Box';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Typography from '@mui/material/Typography';
import { ALPHA_COLOR } from '@src/constants/color';

import { MASTERS } from '@src/service/master';
import { Button } from '@styledComponents/Button';
import type { DataEntry } from '@type/type';
import { useState } from 'react';

interface MessageDialogProps {
  open: boolean;
  onCancel: () => void;
  onOk: () => Promise<boolean>; // レスポンスやエラーを受け取れるよう調整
  willDeleteData: DataEntry | null;
}

/**
 * MessageDialog
 * @param props
 * @returns
 */
export const DeleteDialog = (props: MessageDialogProps) => {
  const { open = false, onCancel, onOk, willDeleteData } = props;
  const [loading, setLoading] = useState<boolean>(false);

  const handleNavigate = async () => {
    setLoading(true);
    const result = await onOk(); // 処理が終わるまで待つ
    if (!result) {
      console.error(result);
    }
    setLoading(false);
  };

  const handleClose = async () => {
    onCancel();
  };

  return (
    <Dialog open={open}>
      <DialogTitle>⚠️ 選択データの削除確認</DialogTitle>
      <DialogContent>
        <Typography sx={{ fontSize: 12 }} gutterBottom>
          元に戻せませんが、削除しますか。
        </Typography>
        <Box sx={{ p: 1, backgroundColor: ALPHA_COLOR.BLACK_10, '& > p': { fontSize: 12 } }}>
          {willDeleteData?.date !== undefined && (
            <Typography>購入日　 : {willDeleteData?.date}</Typography>
          )}
          {willDeleteData?.paymentPerson !== undefined && (
            <Typography>購入者　 : {MASTERS.getUserName(willDeleteData?.paymentPerson)}</Typography>
          )}
          {willDeleteData?.shop !== undefined && (
            <Typography>購入店　 : {willDeleteData?.shop}</Typography>
          )}
          {willDeleteData?.amount !== undefined && (
            <Typography>購入金額 : {Number(willDeleteData?.amount).toLocaleString()}円</Typography>
          )}
          {willDeleteData?.paymentMethod !== undefined && (
            <Typography>
              支払方法 : {MASTERS.getPaymentMethodName(willDeleteData?.paymentMethod)}
            </Typography>
          )}
          {willDeleteData?.isAdvancePayment !== undefined && (
            <Typography>
              {MASTERS.getAdvancePaymentName(willDeleteData?.isAdvancePayment)}
            </Typography>
          )}
        </Box>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={handleNavigate} loading={loading} sx={{ width: 100 }}>
          削除
        </Button>
        <Button onClick={handleClose} sx={{ width: 100, backgroundColor: ALPHA_COLOR.BLACK_15 }}>
          キャンセル
        </Button>
      </DialogActions>
    </Dialog>
  );
};
