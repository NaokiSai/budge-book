import ListItemButton from '@mui/material/ListItemButton';
import Stack from '@mui/material/Stack';
import { MASTERS } from '@service/master';
import { BASE } from '@src/constants/setting';
import { ListItem } from '@styledComponents/ListItem';
import type { ChartDataCategoryTotals } from '@type/type';
import { BudgeCategoryImage } from './BudgeCategoryImage';
import { BudgeCategoryTotalAmountTypography } from './BudgeCategoryTotalAmountTypography';
import { BudgeCategoryTypography } from './BudgeCategoryTypography';
import { BudgeRateTypography } from './BudgeRateTypography';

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
              <BudgeCategoryTypography color={color}>
                {MASTERS.getPaymentCategoryName(data.label)}
              </BudgeCategoryTypography>
              <BudgeCategoryTotalAmountTypography color={color}>
                {Number(data.value).toLocaleString()}円
              </BudgeCategoryTotalAmountTypography>
              <BudgeRateTypography color={color}>{data.rate?.toFixed(1)}%</BudgeRateTypography>
            </Stack>
          </Stack>
        </Stack>
      </ListItemButton>
    </ListItem>
  );
};
