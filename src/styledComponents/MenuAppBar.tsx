import LogoImage from '@assets/Logo.webp';
import AppBar from '@mui/material/AppBar';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { BASE_COLOR } from '@src/constants/color';
import { Image } from '@styledComponents/Image';
import * as React from 'react';

export const MenuAppBar = () => {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const savedUser = localStorage.getItem('user'); // 画像URL
  const savedUserName = localStorage.getItem('user_name');

  // --- 追加対策: キャッシュ回避のためのURL加工 ---
  const userImageUrl = React.useMemo(() => {
    if (!savedUser) return '';
    // すでに data: 形式（Base64）ならそのまま、URLならタイムスタンプを付与
    if (savedUser.startsWith('data:')) return savedUser;

    const connector = savedUser.includes('?') ? '&' : '?';
    return `${savedUser}${connector}t=${new Date().getTime()}`;
  }, [savedUser]);

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <AppBar position="static" sx={{ minHeight: '48px', backgroundColor: BASE_COLOR.WARM_GOLD }}>
      <Toolbar variant="dense" sx={{ minHeight: '48px', py: 0.5 }}>
        <IconButton size="small" edge="start" color="inherit" aria-label="menu" sx={{ mr: 1 }}>
          {/* ロゴ画像にも念のため追加 */}
          <Image src={LogoImage} sx={{ width: 40, height: 40 }} referrerPolicy="no-referrer" />
        </IconButton>

        <Typography
          variant="subtitle1"
          component="div"
          sx={{ flexGrow: 1, fontSize: '1rem', color: BASE_COLOR.DARK_ESPRESSO }}
        >
          おうち家計簿
        </Typography>

        {savedUser && (
          <div>
            <IconButton
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleMenu}
              color="inherit"
              sx={{ p: 0.25 }}
            >
              <img
                src={userImageUrl}
                alt="User Avatar"
                // 【対策】リファラーを送らない設定
                referrerPolicy="no-referrer"
                style={{ width: 30, height: 30, borderRadius: '50%' }}
              />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorEl}
              anchorOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              open={Boolean(anchorEl)}
              onClose={handleClose}
            >
              <Stack direction="row" sx={{ padding: 1 }}>
                <img
                  src={userImageUrl}
                  alt="User Avatar"
                  // 【対策】リファラーを送らない設定
                  referrerPolicy="no-referrer"
                  style={{ width: 60, height: 60, borderRadius: '50%' }}
                />
                <Typography sx={{ mx: 1, my: 'auto', fontSize: 20 }}>{savedUserName}</Typography>
              </Stack>
              <Divider variant="middle" />
              <MenuItem onClick={handleClose}>ログアウト</MenuItem>
            </Menu>
          </div>
        )}
      </Toolbar>
    </AppBar>
  );
};
