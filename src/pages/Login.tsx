import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import type { CredentialResponse } from '@react-oauth/google';
import { GoogleLogin } from '@react-oauth/google';
import { gasClient } from '@service/api';
import { BASE_COLOR } from '@src/constants/color';
import { Image } from '@styledComponents/Image';
import type { GasResponse } from '@type/type';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TopImage from './../assets/TopLogo.webp';

const PageContainer = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  backgroundColor: BASE_COLOR.CREAM,
  height: '100%',
});

export default function Login() {
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [message, setMessage] = useState('');

  // ★ ログイン画面が開いたとき（マウント時）に、古いキャッシュや認証情報を完全クリアする
  useEffect(() => {
    // 1. ローカルストレージの認証・ユーザー情報を削除
    localStorage.removeItem('idToken');
    localStorage.removeItem('user');
    localStorage.removeItem('user_name');

    // 2. アイコンキャッシュもクリア（必要に応じてキー名を合わせてください）
    localStorage.removeItem('app_icon_cache_v1');
  }, []);

  // ログイン成功後の処理
  const onGoogleSuccess = async (credentialResponse: CredentialResponse) => {
    const idToken = credentialResponse.credential;

    if (!idToken) {
      alert('ログインに失敗しました（トークンが取得できません）');
      return;
    }

    setIsProcessing(true);
    setMessage('認証中...');

    try {
      // API呼び出し
      const result = await gasClient.login(idToken);
      const json: GasResponse = result;

      if (json.httpCode !== 200) {
        throw new Error(json.message || 'サーバーエラーが発生しました');
      }

      // 新しいデータの保存
      localStorage.setItem('idToken', idToken);
      localStorage.setItem('user', json.user?.picture ?? '');
      localStorage.setItem('user_name', json.user?.name ?? '');

      // 画面遷移
      navigate('/home');
    } catch {
      setMessage('認証できませんでした。');
    } finally {
      setIsProcessing(false);
    }
  };

  // 現在の年を取得
  const currentYear = new Date().getFullYear();

  return (
    <PageContainer>
      <Image src={TopImage} sx={{ width: '80%', maxWidth: 300, mt: 'auto', mb: 4 }} />
      <Typography sx={{ color: 'gray', fontSize: 12 }}>
        v{import.meta.env.PACKAGE_VERSION}
      </Typography>
      <Box
        sx={{
          mt: 5,
          mb: 'auto',
          opacity: isProcessing ? 0.5 : 1,
          pointerEvents: isProcessing ? 'none' : 'auto',
        }}
      >
        <GoogleLogin
          onSuccess={onGoogleSuccess}
          onError={() => console.error('Google Auth Failed')}
          useOneTap
        />
        <Typography
          variant="caption"
          sx={{ display: 'block', textAlign: 'center', mt: 1, height: 40 }}
        >
          {message}
        </Typography>
      </Box>

      <Typography sx={{ color: 'gray', fontSize: 12, mb: 2 }}>
        @{currentYear}年 個人利用目的
      </Typography>
    </PageContainer>
  );
}
