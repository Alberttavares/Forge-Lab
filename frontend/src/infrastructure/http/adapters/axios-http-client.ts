import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosResponse } from "axios";
import type {
  HttpClient,
  HttpRequestConfig,
  HttpResponse,
} from "../contracts/http-client";
import { createHttpConfig, type HttpConfig } from "../config/http-config";
import { normalizeHttpError } from "../errors/http-error";

function mapRequestConfig(config?: HttpRequestConfig): AxiosRequestConfig {
  if (!config) {
    return {};
  }

  return {
    headers: config.headers,
    params: config.params,
    timeout: config.timeoutMs,
    signal: config.signal,
    withCredentials: config.withCredentials,
  };
}

function mapResponseHeaders(
  headers: AxiosResponse["headers"]
): Record<string, string> {
  const normalized: Record<string, string> = {};

  for (const [key, value] of Object.entries(headers ?? {})) {
    if (typeof value === "string") {
      normalized[key.toLowerCase()] = value;
    } else if (Array.isArray(value)) {
      normalized[key.toLowerCase()] = value.join(", ");
    }
  }

  return normalized;
}

function mapResponse<T>(response: AxiosResponse<T>): HttpResponse<T> {
  return {
    data: response.data,
    status: response.status,
    headers: mapResponseHeaders(response.headers),
  };
}

export class AxiosHttpClient implements HttpClient {
  private readonly client: AxiosInstance;

  constructor(config: HttpConfig = createHttpConfig()) {
    this.client = axios.create({
      baseURL: config.baseUrl,
      timeout: config.timeoutMs,
      withCredentials: config.withCredentials,
      headers: { ...config.defaultHeaders },
    });

    this.client.interceptors.response.use(
      (response) => response,
      (error) => Promise.reject(normalizeHttpError(error))
    );
  }

  public async get<TResponse>(
    url: string,
    config?: HttpRequestConfig
  ): Promise<HttpResponse<TResponse>> {
    const response = await this.client.get<TResponse>(
      url,
      mapRequestConfig(config)
    );
    return mapResponse(response);
  }

  public async post<TResponse, TBody = unknown>(
    url: string,
    body?: TBody,
    config?: HttpRequestConfig
  ): Promise<HttpResponse<TResponse>> {
    const response = await this.client.post<TResponse>(
      url,
      body,
      mapRequestConfig(config)
    );
    return mapResponse(response);
  }

  public async put<TResponse, TBody = unknown>(
    url: string,
    body?: TBody,
    config?: HttpRequestConfig
  ): Promise<HttpResponse<TResponse>> {
    const response = await this.client.put<TResponse>(
      url,
      body,
      mapRequestConfig(config)
    );
    return mapResponse(response);
  }

  public async patch<TResponse, TBody = unknown>(
    url: string,
    body?: TBody,
    config?: HttpRequestConfig
  ): Promise<HttpResponse<TResponse>> {
    const response = await this.client.patch<TResponse>(
      url,
      body,
      mapRequestConfig(config)
    );
    return mapResponse(response);
  }

  public async delete<TResponse>(
    url: string,
    config?: HttpRequestConfig
  ): Promise<HttpResponse<TResponse>> {
    const response = await this.client.delete<TResponse>(
      url,
      mapRequestConfig(config)
    );
    return mapResponse(response);
  }
}
