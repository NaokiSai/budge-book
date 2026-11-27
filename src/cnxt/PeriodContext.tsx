import dayjs, { type Dayjs } from 'dayjs';
import {
  createContext,
  type ReactNode,
  useContext,
  useState,
} from 'react';

interface PeriodContextType {
  selectedDate: Dayjs;
  setSelectedDate: (date: Dayjs) => void;
  selectedMonth: Dayjs;
  setSelectedMonth: (month: Dayjs) => void;
  resetPeriod: () => void;
}

const PeriodContext = createContext<PeriodContextType | undefined>(undefined);

export const PeriodProvider = ({ children }: { children: ReactNode }) => {
  const [selectedDate, setSelectedDate] = useState<Dayjs>(dayjs());
  const [selectedMonth, setSelectedMonth] = useState<Dayjs>(dayjs());

  const resetPeriod = () => {
    const today = dayjs();
    setSelectedDate(today);
    setSelectedMonth(today);
  };

  return (
    <PeriodContext.Provider
      value={{
        selectedDate,
        setSelectedDate,
        selectedMonth,
        setSelectedMonth,
        resetPeriod,
      }}
    >
      {children}
    </PeriodContext.Provider>
  );
};

export const usePeriod = (): PeriodContextType => {
  const context = useContext(PeriodContext);
  if (!context) {
    throw new Error('usePeriod must be used within a PeriodProvider');
  }
  return context;
};
