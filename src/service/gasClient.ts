/**
 * GAS API クライアント（/exec エンドポイント対応）
 * * 外部ホスティング（Vercel, Netlify等）からPWAとして実行することを想定
 */

// --- 型定義 ---
export type LoginResponse = {
  status: 'success' | 'error';
  message: string;
  user?: { id: string; email: string; name: string; permissions: string[] };
  httpCode: number;
};

export type FetchDataResponse = {
  status: 'success' | 'error';
  message: string;
  data?: {
    date: string;
    granularity: 'summary' | 'detail' | 'full';
    count: number;
    entries: DataEntry[];
  };
  httpCode: number;
};

export type SaveDataResponse = {
  status: 'success' | 'error';
  message: string;
  data?: string;
  httpCode: number;
};

export type FetchImageResponse = {
  status: 'success' | 'error';
  message: string;
  data: string; // "data:image/...;base64,..." 形式の文字列
  httpCode: number;
};

export type FetchAllImagesResponse = {
  status: 'success' | 'error';
  message: string;
  data: Record<string, string>;
  httpCode: number;
};

export type YearlySummaryResponse = {
  status: 'success' | 'error';
  message: string;
  data?: {
    year: number;
    months: {
      month: number;
      categories: {
        categoryId: string;
        amount: number;
      }[];
    }[];
  };
  httpCode?: number;
};

export type GranularityLevel = 'summary' | 'detail' | 'full';

export type DataEntry = {
  id?: string;
  date?: string;
  shop?: string;
  amount?: string;
  category?: string;
  paymentMethod?: string;
  paymentPerson?: string;
  isAdvancePayment?: string;
  memo?: string;
};

// --- クライアントクラス ---

class GASClient {
  private static instance: GASClient; // シングルトン用
  private gasUrl: string;
  // フロントエンド側での簡易キャッシュ（key: "2024-05", value: FetchDataResponse）
  private dataCache: Map<string, FetchDataResponse> = new Map();
  private abortController: AbortController | null = null; // ★追加

  // privateにして外部からの new を禁止
  private constructor(gasUrl: string) {
    this.gasUrl = gasUrl;
  }

  /**
   * インスタンスを取得する（シングルトン）
   */
  public static getInstance(gasUrl?: string): GASClient {
    if (!GASClient.instance) {
      if (!gasUrl) {
        throw new Error('初回初期化にはURLが必要です。');
      }
      GASClient.instance = new GASClient(gasUrl);
    }
    return GASClient.instance;
  }

  /**
   * キャッシュをクリアする（データ更新後などに呼ぶ）
   */
  public clearCache(): void {
    this.dataCache.clear();
  }

  /**
   * Google OAuth トークンを使用してログイン
   * 指定いただいた安定版 fetch 構成を採用
   */
  async login(idToken: string): Promise<LoginResponse> {
    try {
      const url = new URL(this.gasUrl);
      url.searchParams.append('option', 'login');
      url.searchParams.append('id_token', idToken);

      // 指定いただいた構成でのリクエスト
      const response = await fetch(url.toString(), {
        method: 'GET', // GASへの初回アクセスはGETが最も安定
        mode: 'cors',
        redirect: 'follow', // 重要：リダイレクトを自動追跡
      });

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('🔴 ログインエラー:', error);
      return { status: 'error', message: String(error), httpCode: 0 };
    }
  }

  /**
   * データを取得（キャッシュ対応版）
   */
  async fetchData(
    idToken: string,
    date: string,
    granularity: GranularityLevel = 'detail',
    timestamp: number,
    forceFetch: boolean = false
  ): Promise<FetchDataResponse> {
    const cacheKey = `${date}_${granularity}`;

    // forceFetch が false、かつキャッシュがある場合のみキャッシュを返す
    if (!forceFetch) {
      const cachedData = this.dataCache.get(cacheKey);
      if (cachedData !== undefined) {
        return cachedData;
      }
    }

    // ★ 新しいコントローラーを作成
    this.abortController = new AbortController();
    const { signal } = this.abortController;

    try {
      const url = new URL(this.gasUrl);
      url.searchParams.append('option', 'fetch');
      url.searchParams.append('id_token', idToken);
      url.searchParams.append('date', date);
      url.searchParams.append('granularity', granularity);
      url.searchParams.append('timestamp', timestamp.toString());

      const response = await fetch(url.toString(), {
        method: 'GET',
        mode: 'cors',
        redirect: 'follow',
        signal, // ★追加
      });

      if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

      const result = await response.json();

      // 2. 成功したらキャッシュに保存
      if (result.status === 'success') {
        this.dataCache.set(cacheKey, result);
      }

      return result;
    } catch (error) {
      console.error('🔴 データ取得エラー:', error);
      return { status: 'error', message: String(error), httpCode: 0 };
    }
  }

  async fetchYearlySummary(idToken: string, year: number, timestamp: number): Promise<YearlySummaryResponse> {
    try {
      const url = new URL(this.gasUrl);
      url.searchParams.append('option', 'yearly-summary');
      url.searchParams.append('id_token', idToken);
      url.searchParams.append('year', year.toString());
      url.searchParams.append('timestamp', timestamp.toString());

      const response = await fetch(url.toString(), {
        method: 'GET',
        mode: 'cors',
        redirect: 'follow',
      });

      if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

      return await response.json();
    } catch (error) {
      console.error('🔴 年次集計取得エラー:', error);
      return { status: 'error', message: String(error), httpCode: 0 };
    }
  }

  /**
   * データを保存（データセット）
   * POSTリクエストもリダイレクト追跡を必須とする
   */
  async postData(
    idToken: string,
    data: string,
    timestamp: number,
    option: 'saveUpdate' | 'saveEdit' | 'remove'
  ): Promise<SaveDataResponse> {
    try {
      const url = new URL(this.gasUrl);
      url.searchParams.append('option', option);
      url.searchParams.append('id_token', idToken);
      url.searchParams.append('timestamp', timestamp.toString());

      const response = await fetch(url.toString(), {
        method: 'POST',
        mode: 'cors',
        redirect: 'follow', // POST後の完了画面へのリダイレクトを追跡して結果を取得
        headers: {
          'Content-Type': 'text/plain', // CORSプリフライト回避のため
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

      const responseData = await response.json();

      return responseData;
    } catch (error) {
      console.error('🔴', error);
      return { status: 'error', message: String(error), httpCode: 0 };
    }
  }

  /**
   * Googleドライブから画像（Base64）を取得する
   */
  async fetchImage(
    idToken: string,
    targetPath: string,
    timestamp: number
  ): Promise<FetchImageResponse> {
    try {
      const url = new URL(this.gasUrl);
      url.searchParams.append('option', 'image');
      url.searchParams.append('id_token', idToken);
      url.searchParams.append('id', targetPath);
      url.searchParams.append('timestamp', timestamp.toString());

      const response = await fetch(url.toString(), {
        method: 'GET',
        mode: 'cors',
        redirect: 'follow',
      });

      if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

      const result = await response.json();
      if (result.status === 'error') {
        throw new Error(result.message);
      }

      // Base64データ (data:image/...;base64,...) を含む結果すべてを返す
      return result;
    } catch (error) {
      console.error('🔴 画像取得エラー:', error);
      return { status: 'error', message: String(error), data: '', httpCode: 0 };
    }
  }

  async fetchAllImages(idToken: string, timestamp: number): Promise<FetchAllImagesResponse> {
    try {
      const url = new URL(this.gasUrl);
      url.searchParams.append('option', 'all-image');
      url.searchParams.append('id_token', idToken);
      url.searchParams.append('timestamp', timestamp.toString());

      const response = await fetch(url.toString(), {
        method: 'GET',
        mode: 'cors',
        redirect: 'follow',
      });

      if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

      const result = await response.json();
      if (result.status === 'error') {
        throw new Error(result.message);
      }

      // Base64データ (data:image/...;base64,...) を含む結果すべてを返す
      return result;
    } catch (error) {
      console.error('🔴 画像取得エラー:', error);
      return { status: 'error', message: String(error), data: {}, httpCode: 0 };
    }
  }
}

export default GASClient;
