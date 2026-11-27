import Badge from '@mui/material/Badge';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { MASTERS } from '@service/master';
import { BASE } from '@src/constants/setting';
import { BudgeCategoryImage } from '@src/features/analytics/components/list/BudgeCategoryImage';
import { ListItem } from '@styledComponents/ListItem';
import type { DataEntry } from '@type/type';
import { memo } from 'react';

export const BudgeListItem = memo(function BudgeListItem({ entry }: { entry: DataEntry }) {
  return (
    <ListItem key={entry.id}>
      <Stack direction="row" spacing={2} sx={{ width: '100%' }}>
        <Badge
          color="info"
          badgeContent="立替"
          sx={{
            ' .MuiBadge-badge': {
              fontSize: 8,
              lineHeight: '8px',
              height: 'fit-content',
              padding: '2px 4px',
              display: entry.isAdvancePayment === 'PISADV002' ? 'unset' : 'none',
            },
          }}
        >
          <BudgeCategoryImage src={`${BASE}assets/${entry.category}.webp`} />
        </Badge>
        <Stack direction="column" spacing={0.1} sx={{ width: '100%', my: 'auto !important' }}>
          <Stack direction="row" sx={{ width: '100%' }}>
            <Typography sx={{ fontSize: 12, ml: 0, mr: 'auto' }}>
              {MASTERS.getPaymentCategoryName(entry.category)}
            </Typography>
            <Typography sx={{ fontSize: 12, ml: 'auto', mr: 0 }}>
              {Number(entry.amount).toLocaleString()}円
            </Typography>
          </Stack>
          <Stack direction="row" sx={{ width: '100%' }}>
            <Typography sx={{ fontSize: 8, ml: 0, mr: 'auto' }}>
              {MASTERS.getUserName(entry.paymentPerson)} | {entry.shop}
            </Typography>
            <Typography sx={{ fontSize: 8, ml: 'auto', mr: 0 }}>
              {MASTERS.getPaymentMethodName(entry.paymentMethod)}
            </Typography>
          </Stack>
        </Stack>
      </Stack>
    </ListItem>
  );
});
