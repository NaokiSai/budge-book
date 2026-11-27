import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import { ListItem } from '@styledComponents/ListItem';

type BudgeListItemSkeletonProps = {
  index: number;
};

export const BudgeListItemSkeleton = (props: BudgeListItemSkeletonProps) => {
  return (
    <ListItem key={props.index}>
      <Stack direction="row" sx={{ width: '100%', justifyContent: 'center', alignItems: 'center' }}>
        <Skeleton
          variant="rectangular"
          width={36}
          height={36}
          sx={{ my: 'auto !important', borderRadius: '4px' }}
        />
        <Stack direction="row" sx={{ width: 'calc(100% - 36px)' }}>
          <Stack direction="column" sx={{ width: 150, pl: 1 }}>
            <Skeleton variant="text" sx={{ width: '80%', fontSize: 16 }} />
            <Skeleton variant="text" sx={{ width: '100%', fontSize: 10 }} />
          </Stack>
          <Stack direction="column" sx={{ width: 150, ml: 'auto', mr: 0 }}>
            <Skeleton variant="text" sx={{ width: '50%', fontSize: 16, ml: 'auto' }} />
            <Skeleton variant="text" sx={{ width: '80%', fontSize: 10, ml: 'auto' }} />
          </Stack>
        </Stack>
      </Stack>
    </ListItem>
  );
};
