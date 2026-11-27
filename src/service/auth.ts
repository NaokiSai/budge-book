import { jwtDecode } from 'jwt-decode';
import type { FetchDataResponse } from '@type/type';

export type AuthResult =
  | { ok: true; idToken: string }
  | { ok: false; response: FetchDataResponse };

export const getValidTokenWithRetry = async (
  maxRetries = 3,
  delay = 200
): Promise<string | null> => {
  for (let i = 0; i < maxRetries; i++) {
    const token = localStorage.getItem('idToken');
    if (token) return token;
    await new Promise((resolve) => setTimeout(resolve, delay));
  }
  return null;
};

export const checkAuth = async (retry = false): Promise<AuthResult> => {
  const idToken = retry
    ? await getValidTokenWithRetry()
    : localStorage.getItem('idToken');

  if (!idToken) {
    return {
      ok: false,
      response: {
        status: 'error',
        message: 'ログインが必要です',
        httpCode: 401,
        user: '',
      },
    };
  }

  try {
    const decoded = jwtDecode<{ exp: number }>(idToken);
    const currentTime = Date.now() / 1000;

    if (!decoded.exp || decoded.exp < currentTime + 300) {
      return {
        ok: false,
        response: {
          status: 'error',
          message: 'IDトークンが期限切れです',
          httpCode: 419,
          user: '',
        },
      };
    }

    return { ok: true, idToken };
  } catch {
    return {
      ok: false,
      response: {
        status: 'error',
        message: 'IDトークンが無効です',
        httpCode: 419,
        user: '',
      },
    };
  }
};
