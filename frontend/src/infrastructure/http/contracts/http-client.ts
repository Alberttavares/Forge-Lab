export type HttpQueryParams = Record<
  string,
  string | number | boolean | null | undefined
>;

export interface HttpRequestConfig {
  headers?: Record<string, string>;
  params?: HttpQueryParams;
  timeoutMs?: number;
  signal?: AbortSignal;
  withCredentials?: boolean;
}

export interface HttpResponse<T = unknown> {
  data: T;
  status: number;
  headers: Record<string, string>;
}

export interface HttpClient {
  get<TResponse>(
    url: string,
    config?: HttpRequestConfig
  ): Promise<HttpResponse<TResponse>>;

  post<TResponse, TBody = unknown>(
    url: string,
    body?: TBody,
    config?: HttpRequestConfig
  ): Promise<HttpResponse<TResponse>>;

  put<TResponse, TBody = unknown>(
    url: string,
    body?: TBody,
    config?: HttpRequestConfig
  ): Promise<HttpResponse<TResponse>>;

  patch<TResponse, TBody = unknown>(
    url: string,
    body?: TBody,
    config?: HttpRequestConfig
  ): Promise<HttpResponse<TResponse>>;

  delete<TResponse>(
    url: string,
    config?: HttpRequestConfig
  ): Promise<HttpResponse<TResponse>>;
}
