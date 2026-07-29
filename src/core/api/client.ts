/**
 * Enterprise API Client with interceptors, caching, and retry logic.
 */

interface FetchOptions extends RequestInit {
  timeout?: number;
  retries?: number;
  cacheTime?: number;
  useCache?: boolean;
}

class ApiClient {
  private baseURL: string;
  private defaultTimeout: number;
  private cache: Map<string, { data: any; expiry: number }>;

  constructor(baseURL: string, defaultTimeout = 15000) {
    this.baseURL = baseURL;
    this.defaultTimeout = defaultTimeout;
    this.cache = new Map();
  }

  private async fetchWithTimeout(url: string, options: FetchOptions): Promise<Response> {
    const { timeout = this.defaultTimeout } = options;
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), timeout);

    try {
      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
      });
      clearTimeout(id);
      return response;
    } catch (error) {
      clearTimeout(id);
      throw error;
    }
  }

  private async fetchWithRetry(url: string, options: FetchOptions): Promise<Response> {
    const { retries = 3 } = options;
    let attempt = 0;

    while (attempt < retries) {
      try {
        const res = await this.fetchWithTimeout(url, options);
        if (!res.ok && res.status >= 500) {
          throw new Error(`Server Error: ${res.status}`);
        }
        return res;
      } catch (error) {
        attempt++;
        if (attempt >= retries) throw error;
        // Exponential backoff
        await new Promise((resolve) => setTimeout(resolve, 1000 * Math.pow(2, attempt)));
      }
    }
    throw new Error('Max retries reached');
  }

  public async request<T>(endpoint: string, options: FetchOptions = {}): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    const cacheKey = `${options.method || 'GET'}:${url}`;

    if (options.useCache && options.method !== 'POST') {
      const cached = this.cache.get(cacheKey);
      if (cached && cached.expiry > Date.now()) {
        return cached.data as T;
      }
    }

    const token = localStorage.getItem('mavuno_token');
    const headers = new Headers(options.headers);
    if (!headers.has('Content-Type') && !(options.body instanceof FormData)) {
      headers.set('Content-Type', 'application/json');
    }
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }

    const response = await this.fetchWithRetry(url, { ...options, headers });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `API Error: ${response.status}`);
    }

    const data = await response.json();

    if (options.useCache && options.cacheTime) {
      this.cache.set(cacheKey, {
        data,
        expiry: Date.now() + options.cacheTime,
      });
    }

    return data as T;
  }

  public get<T>(endpoint: string, options?: Omit<FetchOptions, 'method'>) {
    return this.request<T>(endpoint, { ...options, method: 'GET' });
  }

  public post<T>(endpoint: string, body: any, options?: Omit<FetchOptions, 'method' | 'body'>) {
    return this.request<T>(endpoint, {
      ...options,
      method: 'POST',
      body: JSON.stringify(body),
    });
  }

  public put<T>(endpoint: string, body: any, options?: Omit<FetchOptions, 'method' | 'body'>) {
    return this.request<T>(endpoint, {
      ...options,
      method: 'PUT',
      body: JSON.stringify(body),
    });
  }

  public delete<T>(endpoint: string, options?: Omit<FetchOptions, 'method'>) {
    return this.request<T>(endpoint, { ...options, method: 'DELETE' });
  }
}

export const api = new ApiClient(import.meta.env.VITE_API_BASE_URL || '/api');
