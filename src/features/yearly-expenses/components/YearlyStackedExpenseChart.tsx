// src/features/yearly-expenses/components/YearlyStackedExpenseChart.tsx
import noDataUrl from '@assets/NoData.webp';
import { StyledMenuItem } from '@features/transactions/components/forms/StyledMenuItem';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import Paper from '@mui/material/Paper';
import Select from '@mui/material/Select';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import { BarChart } from '@mui/x-charts/BarChart';
import { SETTING_YEAR } from '@src/constants/setting';
import { Image } from '@styledComponents/Image';
import {
  EXPENSE_GROUP_META,
  getGroupCategoryNames,
  type StackedExpenseChartPoint,
} from '../utils/budgetChartUtils';

const ExpenseGroupLegend = styled(Box)(({ theme }) => ({
  paddingTop: theme.spacing(2),
  borderTop: `1px solid ${theme.palette.divider}`,
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: theme.spacing(1.5),
  [theme.breakpoints.up('sm')]: {
    gridTemplateColumns: '1fr 1fr',
  },
}));

const ExpenseGroupItem = styled(Box)(({ theme }) => ({
  padding: theme.spacing(1.25),
  borderRadius: theme.spacing(0.75),
  backgroundColor: theme.palette.action.hover,
  display: 'flex',
  alignItems: 'flex-start',
  gap: theme.spacing(1),
}));

const ExpenseGroupSwatch = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'groupColor',
})<{ groupColor: string }>(({ groupColor, theme }) => ({
  width: 12,
  height: 12,
  borderRadius: '3px',
  backgroundColor: groupColor,
  marginTop: theme.spacing(0.5),
  flexShrink: 0,
}));

interface YearlyStackedExpenseChartProps {
  year: number;
  onYearChange: (year: number) => void;
  data: StackedExpenseChartPoint[];
  loading: boolean;
  error: string | null;
}

const formatYen = (value: number | null): string => {
  if (value === null) return '';
  return `${value.toLocaleString('ja-JP')}円`;
};

const formatManYenAxis = (value: number): string => {
  return `${Math.round(value / 10000)}万`;
};

export function YearlyStackedExpenseChart({
  year,
  onYearChange,
  data,
  loading,
  error,
}: YearlyStackedExpenseChartProps) {
  const xLabels = data.map((d) => d.label);
  const hasData = data.some((point) => point.total !== 0);

  return (
    <Paper sx={{ p: 2.5, borderRadius: 2, overflow: 'auto' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
        <FormControl size="small">
          <Select
            value={year}
            onChange={(event) => onYearChange(Number(event.target.value))}
            inputProps={{ 'aria-label': '表示する年' }}
            sx={{ minWidth: 96 }}
          >
            {SETTING_YEAR.map((item) => (
              <StyledMenuItem key={item} value={item}>
                {item}
              </StyledMenuItem>
            ))}
          </Select>
        </FormControl>
        <Typography variant="h6">年 月別支出推移</Typography>
      </Box>

      {loading ? (
        <>
          <Skeleton variant="rounded" height={300} />
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={1.5}
            sx={{ pt: 2, mt: 2, borderTop: '1px solid', borderColor: 'divider' }}
          >
            {[0, 1, 2, 3].map((item) => (
              <Skeleton key={item} variant="rounded" height={56} sx={{ flex: 1 }} />
            ))}
          </Stack>
        </>
      ) : error ? (
        <Alert severity="error">{error}</Alert>
      ) : hasData ? (
        <>
          <Box sx={{ width: '100%', height: 300 }}>
            <BarChart
              xAxis={[{ scaleType: 'band', data: xLabels }]}
              yAxis={[{ valueFormatter: formatManYenAxis }]}
              series={EXPENSE_GROUP_META.map((group) => ({
                id: group.key,
                label: group.title,
                data: data.map((d) => d[group.key]),
                stack: 'expense',
                color: group.color,
                valueFormatter: formatYen,
              }))}
              hideLegend
              slotProps={{
                legend: {
                  position: { vertical: 'top', horizontal: 'center' },
                },
              }}
            />
          </Box>

          <ExpenseGroupLegend>
            {EXPENSE_GROUP_META.map((group) => {
              const names = getGroupCategoryNames(group.categoryIds).join(' / ');
              return (
                <ExpenseGroupItem key={group.key}>
                  <ExpenseGroupSwatch groupColor={group.color} />
                  <Box sx={{ minWidth: 0 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                      {group.title}
                    </Typography>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ display: 'block', lineHeight: 1.5 }}
                    >
                      {names}
                    </Typography>
                </Box>
                </ExpenseGroupItem>
              );
            })}
          </ExpenseGroupLegend>
        </>
      ) : (
        <Box sx={{ minHeight: 300, display: 'flex', justifyContent: 'center' }}>
          <Image src={noDataUrl} alt="No data" />
        </Box>
      )}
    </Paper>
  );
}
