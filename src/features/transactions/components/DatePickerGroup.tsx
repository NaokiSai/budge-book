import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { SETTING_YEAR } from '@src/constants/setting';
import dayjs, { Dayjs } from 'dayjs';
import React, { useEffect, useState } from 'react';
import { StyledMenuItem } from './forms/StyledMenuItem';

type DatePickerGroupProps = {
  range?: 'year' | 'month' | 'date';
  setSelectedDate: (d: Dayjs) => void;
  initialDate?: Dayjs;
};

export const DatePickerGroup = (props: DatePickerGroupProps) => {
  const { range = 'date', setSelectedDate, initialDate } = props;

  const [year, setYear] = useState<number>(
    Number(initialDate?.format('YYYY') ?? dayjs().format('YYYY'))
  );
  const [month, setMonth] = useState<number>(
    Number(initialDate?.format('MM') ?? dayjs().format('MM'))
  );
  const [day, setDay] = useState<number>(Number(initialDate?.format('DD') ?? dayjs().format('DD')));

  const [maxDays, setMaxDays] = useState<number>(initialDate ? initialDate.daysInMonth() : 31);

  // ★ ユーザーの操作時のみ親に通知する関数
  const notifyDateChange = (y: number, m: number, d: number) => {
    const newDate =
      range === 'date'
        ? dayjs(`${y}-${m.toString().padStart(2, '0')}-${d.toString().padStart(2, '0')}`)
        : dayjs(`${y}-${m.toString().padStart(2, '0')}-01`);
    setSelectedDate(newDate);
  };

  // useEffect は「月が変わったときの最大日数の計算」と「日のパッチ（存在しない日付の補正）」だけに専念させる
  // （※ここでは絶対に setSelectedDate を呼ばない！）
  useEffect(() => {
    const lastDayOfMonth = dayjs(`${year}-${month}-01`).endOf('month').date();
    setMaxDays(lastDayOfMonth);

    if (day > lastDayOfMonth) {
      setDay(lastDayOfMonth);
    }
  }, [year, month, day]);

  return (
    <Stack direction="row" spacing={1} sx={{ mx: 'auto', width: 'fit-content' }}>
      {/* 年 */}
      <FormControl>
        <Select
          value={year}
          onChange={(e) => {
            const newYear = Number(e.target.value);
            setYear(newYear);
            const lastDay = dayjs(`${newYear}-${month}-01`).endOf('month').date();
            const newDay = day > lastDay ? lastDay : day;
            if (day > lastDay) setDay(newDay);

            // ユーザーが変更したときだけ通知
            notifyDateChange(newYear, month, newDay);
          }}
          sx={{ width: 90 }}
          size="small"
        >
          {SETTING_YEAR.map((y) => (
            <StyledMenuItem key={y} value={y}>
              {y}
            </StyledMenuItem>
          ))}
        </Select>
      </FormControl>

      {/* 月 */}
      {(range === 'month' || range === 'date') && (
        <React.Fragment>
          <Typography variant="h6" sx={{ alignSelf: 'center' }}>
            /
          </Typography>
          <FormControl>
            <Select
              value={month}
              onChange={(e) => {
                const newMonth = Number(e.target.value);
                setMonth(newMonth);
                const lastDay = dayjs(`${year}-${newMonth}-01`).endOf('month').date();
                const newDay = day > lastDay ? lastDay : day;
                if (day > lastDay) setDay(newDay);

                // ユーザーが変更したときだけ通知
                notifyDateChange(year, newMonth, newDay);
              }}
              size="small"
              sx={{ width: 70 }}
            >
              {[...Array(12)].map((_, i) => (
                <StyledMenuItem key={i + 1} value={i + 1}>
                  {i + 1}
                </StyledMenuItem>
              ))}
            </Select>
          </FormControl>
        </React.Fragment>
      )}

      {/* 日 */}
      {range === 'date' && (
        <React.Fragment>
          <Typography variant="h6" sx={{ alignSelf: 'center' }}>
            /
          </Typography>
          <FormControl>
            <Select
              value={day}
              onChange={(e) => {
                const newDay = Number(e.target.value);
                setDay(newDay);

                // ユーザーが変更したときだけ通知
                notifyDateChange(year, month, newDay);
              }}
              size="small"
              sx={{ width: 70 }}
            >
              {[...Array(maxDays)].map((_, i) => (
                <StyledMenuItem key={i + 1} value={i + 1}>
                  {i + 1}
                </StyledMenuItem>
              ))}
            </Select>
          </FormControl>
        </React.Fragment>
      )}
    </Stack>
  );
};
