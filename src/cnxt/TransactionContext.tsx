import {
  getData,
  postEditData,
  postRemoveData,
  postUpdateData,
} from '@service/DataService';
import type { DataEntry } from '@type/type';
import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { usePeriod } from './PeriodContext';

interface TransactionContextType {
  data: DataEntry[];
  setData: (newData: DataEntry[]) => void;
  isLoading: boolean;
  openTimeoutDialog: boolean;
  setOpenTimeoutDialog: (open: boolean) => void;
  handleDeleteData: (id: string) => Promise<boolean>;
  handleAddData: (payload: DataEntry) => Promise<boolean>;
  handleUpdateData: (payload: DataEntry) => Promise<boolean>;
  resetContext: () => void;
}

const TransactionContext = createContext<TransactionContextType | undefined>(undefined);

export const TransactionProvider = ({ children }: { children: ReactNode }) => {
  const { selectedMonth, setSelectedDate, resetPeriod } = usePeriod();
  const [data, setData] = useState<DataEntry[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [openTimeoutDialog, setOpenTimeoutDialog] = useState(false);
  const requestedMonth = useRef('');

  useEffect(() => {
    if (!selectedMonth) return;

    setData([]);
    setSelectedDate(selectedMonth);
    const monthStr = selectedMonth.format('YYYY-MM');
    requestedMonth.current = monthStr;

    const fetchMonthData = async (targetMonth: string) => {
      setIsLoading(true);
      try {
        const response = await getData(targetMonth);

        if (response?.status === 'error' && response.httpCode === 419) {
          if (requestedMonth.current === targetMonth) {
            setOpenTimeoutDialog(true);
          }
          return;
        }

        if (
          requestedMonth.current === targetMonth &&
          response?.data?.period === targetMonth
        ) {
          setData(response.data.entries);
        }
      } catch (error) {
        console.error('月別データの取得に失敗しました:', error);
      } finally {
        if (requestedMonth.current === targetMonth) {
          setIsLoading(false);
        }
      }
    };

    void fetchMonthData(monthStr);
  }, [selectedMonth, setSelectedDate]);

  const handleDeleteData = async (id: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      const targetEntry = data.find((item) => item.id === id);
      if (!targetEntry) {
        console.error('削除対象のデータが見つかりませんでした:', id);
        return false;
      }

      const response = await postRemoveData(JSON.stringify(targetEntry));
      if (response?.status === 'error' && response.httpCode === 419) {
        setOpenTimeoutDialog(true);
        return false;
      }
      if (response?.status === 'success') {
        setData((prevData) => prevData.filter((item) => item.id !== id));
        return true;
      }
      return false;
    } catch (error) {
      console.error('データの削除に失敗しました:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddData = async (payload: DataEntry): Promise<boolean> => {
    setIsLoading(true);
    try {
      const response = await postEditData(JSON.stringify(payload));
      if (response?.status === 'error' && response.httpCode === 419) {
        setOpenTimeoutDialog(true);
        return false;
      }
      if (response?.status === 'success') {
        setData((prevData) => [payload, ...prevData]);
        return true;
      }
      return false;
    } catch (error) {
      console.error('データの追加に失敗しました:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateData = async (payload: DataEntry): Promise<boolean> => {
    setIsLoading(true);
    try {
      const response = await postUpdateData(JSON.stringify(payload));
      if (response?.status === 'error' && response.httpCode === 419) {
        setOpenTimeoutDialog(true);
        return false;
      }
      if (response?.status === 'success') {
        setData((prevData) =>
          prevData.map((item) => (item.id === payload.id ? payload : item))
        );
        return true;
      }
      return false;
    } catch (error) {
      console.error('データの更新に失敗しました:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const resetContext = () => {
    requestedMonth.current = '';
    setData([]);
    setIsLoading(false);
    setOpenTimeoutDialog(false);
    resetPeriod();
  };

  return (
    <TransactionContext.Provider
      value={{
        data,
        setData,
        isLoading,
        openTimeoutDialog,
        setOpenTimeoutDialog,
        handleDeleteData,
        handleAddData,
        handleUpdateData,
        resetContext,
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
};

export const useTransactions = (): TransactionContextType => {
  const context = useContext(TransactionContext);
  if (!context) {
    throw new Error('useTransactions must be used within a TransactionProvider');
  }
  return context;
};
