import ListItemButton from '@mui/material/ListItemButton';
import Stack from '@mui/material/Stack';
import { MASTERS } from '@service/master';
import { BASE } from '@src/constants/setting';
import { ListItem } from '@styledComponents/ListItem';
import type { ChartDataCategoryTotals } from '@type/type';
import { BudgeCategoryImage } from './BudgeCategoryImage';
import { BudgeCategoryTotalAmountTypograhpy } from './BudgeCategoryTotalAmountTypograhpy';
import { BudgeCategoryTypograhpy } from './BudgeCategoryTypograhpy';
import { BudgeRateTypograhpy } from './BudgeRateTypograhpy';

/**
 * BudgeCategoryListItemProps
 */
type BudgeCategoryListItemProps = {
  data: ChartDataCategoryTotals;
  color: string;
  index: number;
  onClick: (index: number) => void;
};

/**
 * BudgeCategoryListItem
 * @param props
 * @returns
 */
export const BudgeCategoryListItem = (props: BudgeCategoryListItemProps) => {
  const { data, color, onClick } = props;

  return (
    <ListItem sx={{ width: '100%', padding: 0 }}>
      <ListItemButton
        sx={{ padding: '8px 4px' }}
        onClick={() => {
          onClick(props.index);
        }}
      >
        <Stack direction="row" spacing={0} sx={{ width: '100%' }}>
          <BudgeCategoryImage src={`${BASE}assets/${data.catid}.webp`} />
          <Stack
            direction="column"
            spacing={0.1}
            sx={{ flexGrow: 1, justifyContent: 'center', width: 'calc(100% - 36px)' }}
          >
            <Stack direction="row" sx={{ width: '100%' }}>
              <BudgeCategoryTypograhpy color={color}>
                {MASTERS.getPaymentCategoryName(data.label)}
              </BudgeCategoryTypograhpy>
              <BudgeCategoryTotalAmountTypograhpy color={color}>
                {Number(data.value).toLocaleString()}円
              </BudgeCategoryTotalAmountTypograhpy>
              <BudgeRateTypograhpy color={color}>{data.rate?.toFixed(1)}%</BudgeRateTypograhpy>
            </Stack>
          </Stack>
        </Stack>
      </ListItemButton>
    </ListItem>
  );
};
