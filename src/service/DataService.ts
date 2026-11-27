import type { FetchDataResponse } from '@type/type';
import { gasClient } from './api';
import { checkAuth } from './auth';

const handleApiError = (operation: string, error: unknown): null => {
  console.error(`${operation}に失敗しました:`, error);
  return null;
};

export const getData = async (date: string): Promise<FetchDataResponse | null> => {
  const auth = await checkAuth(true);
  if (!auth.ok) return auth.response;

  try {
    const timestamp = Date.now();
    const response = await gasClient.fetchData(auth.idToken, date, 'detail', timestamp, false);

    if (response.status === 'error') {
      throw new Error(response.message);
    }

    return response as FetchDataResponse;
  } catch (error) {
    return handleApiError('データ取得', error);
  }
};

export const postEditData = async (data: string): Promise<FetchDataResponse | null> => {
  const auth = await checkAuth();
  if (!auth.ok) return auth.response;

  try {
    const response = await gasClient.postData(auth.idToken, data, Date.now(), 'saveEdit');

    if (response.status === 'error') {
      throw new Error(response.message);
    }

    gasClient.clearCache();
    return response as FetchDataResponse;
  } catch (error) {
    return handleApiError('データ追加', error);
  }
};

export const postUpdateData = async (data: string): Promise<FetchDataResponse | null> => {
  const auth = await checkAuth();
  if (!auth.ok) return auth.response;

  try {
    const response = await gasClient.postData(auth.idToken, data, Date.now(), 'saveUpdate');

    if (response.status === 'error') {
      throw new Error(response.message);
    }

    gasClient.clearCache();
    return response as FetchDataResponse;
  } catch (error) {
    return handleApiError('データ更新', error);
  }
};

export const postRemoveData = async (data: string): Promise<FetchDataResponse | null> => {
  const auth = await checkAuth();
  if (!auth.ok) return auth.response;

  try {
    const response = await gasClient.postData(auth.idToken, data, Date.now(), 'remove');

    if (response.status === 'error') {
      throw new Error(response.message);
    }

    gasClient.clearCache();
    return response as FetchDataResponse;
  } catch (error) {
    return handleApiError('データ削除', error);
  }
};

export const CheckDeadlineToken = async (): Promise<FetchDataResponse> => {
  const auth = await checkAuth();
  return auth.ok ? { status: 'success', message: '', httpCode: 200, user: '' } : auth.response;
};

export const getImage = async (targetPath: string): Promise<string | null> => {
  const auth = await checkAuth();
  if (!auth.ok) return null;

  try {
    const response = await gasClient.fetchImage(auth.idToken, targetPath, Date.now());

    if (response.status === 'error') {
      throw new Error(response.message);
    }

    return response.data || null;
  } catch (error) {
    return handleApiError('画像取得', error);
  }
};

export const getAllImages = async (): Promise<Record<string, string> | null> => {
  const auth = await checkAuth();
  if (!auth.ok) return null;

  try {
    const response = await gasClient.fetchAllImages(auth.idToken, Date.now());

    if (response.status === 'error') {
      throw new Error(response.message);
    }

    return response.data || null;
  } catch (error) {
    return handleApiError('画像一覧取得', error);
  }
};
