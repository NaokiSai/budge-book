import AddImage from '@assets/Add.webp';
import ChartImage from '@assets/Chart.webp';
import HomeImage from '@assets/Home.webp';
import PayImage from '@assets/Pay.webp';
import SettingImage from '@assets/Setting.webp';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import Box from '@mui/material/Box';
import MuiPaper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';
import { ALPHA_COLOR, BASE_COLOR } from '@src/constants/color';
import { Image } from '@styledComponents/Image';
import { StyledBottomNavigation } from '@styledComponents/StyledBottomNavigation';
import React, { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const Paper = styled(MuiPaper)({
  position: 'fixed',
  bottom: 0,
  left: 0,
  right: 0,
  boxShadow: `0px -5px 10px ${ALPHA_COLOR.BLACK_20}`,
  borderRadius: 0,
});

type BottomNavigationProps = {
  // 必要に応じてpropsを追加できます
  loadingCtx: boolean; // 例: ローディング状態を示すフラグ
};

export const BottomNavigation = (props: BottomNavigationProps) => {
  const { loadingCtx } = props;

  const navigate = useNavigate();
  const location = useLocation();
  const [value, setValue] = useState(0);

  const getValueFromPath = useCallback((pathname: string): number => {
    if (pathname === '/home' || pathname === '/') return 0;
    if (pathname === '/analytics') return 1;
    if (pathname === '/add') return 2;
    if (pathname === '/reimburse') return 3;
    if (pathname === '/paymethod') return 4;
    return 0;
  }, []);

  useEffect(() => {
    setValue(getValueFromPath(location.pathname));
  }, [location.pathname, getValueFromPath]);

  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    // ナビゲーションは素直に画面遷移だけに専念させる
    const paths = ['/home', '/analytics', '/add', '/reimburse', '/paymethod'];
    navigate(paths[newValue] || '/home');
  };

  return (
    <React.Fragment>
      <Paper elevation={12}>
        <StyledBottomNavigation
          value={value}
          onChange={handleChange}
          sx={{
            overflow: 'visible',
            backgroundColor: BASE_COLOR.LIGHTER_GRAY,
            height: 64,
            '& .MuiBottomNavigationAction-root': {
              minWidth: 'auto',
              p: '3px 0',
              fontSize: '0.65rem',
              '&.Mui-selected': {
                fontSize: '0.65rem',
              },
            },
          }}
        >
          <BottomNavigationAction
            disabled={loadingCtx}
            icon={<Image src={HomeImage} sx={{ width: 36 }} />}
          />
          <BottomNavigationAction
            disabled={loadingCtx}
            icon={<Image src={ChartImage} sx={{ width: 54 }} />}
          />
          <BottomNavigationAction
            disabled={loadingCtx}
            sx={{ paddingBottom: '12px!important' }}
            icon={
              <Image
                src={AddImage}
                sx={{ width: 68, backgroundColor: BASE_COLOR.GOLDEN_YELLOW, borderRadius: '50%' }}
              />
            }
          />
          <BottomNavigationAction
            disabled={loadingCtx}
            icon={<Image src={PayImage} sx={{ width: 50 }} />}
          />
          <BottomNavigationAction
            disabled={loadingCtx}
            icon={<Image src={SettingImage} sx={{ width: 60 }} />}
          />
        </StyledBottomNavigation>
      </Paper>
      <Box sx={{ minHeight: 56 }} />
      {/* TimeoutDialog はアプリのルート付近（App.tsxなど）か、DataContextを監視する共通レイアウトに置いておくのが理想です */}
    </React.Fragment>
  );
};
