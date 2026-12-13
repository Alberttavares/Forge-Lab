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
  private client: AxiosInstance | null;
  private readonly explicitConfig?: HttpConfig;

  constructor(config?: HttpConfig) {
    this.explicitConfig = config;
    // Defer env validation when no explicit config is given so static prerendering
    // and frontend-only deploys do not fail before any HTTP request is issued.
    this.client = config ? this.createAxiosInstance(config) : null;
  }

  private createAxiosInstance(config: HttpConfig): AxiosInstance {
    const instance = axios.create({
      baseURL: config.baseUrl,
      timeout: config.timeoutMs,
      withCredentials: config.withCredentials,
      headers: { ...config.defaultHeaders },
    });

    instance.interceptors.response.use(
      (response) => response,
      (error) => Promise.reject(normalizeHttpError(error))
    );

    return instance;
  }

  private getClient(): AxiosInstance {
    if (!this.client) {
      this.client = this.createAxiosInstance(
        this.explicitConfig ?? createHttpConfig()
      );
    }

    return this.client;
  }

  public async get<TResponse>(
    url: string,
    config?: HttpRequestConfig
  ): Promise<HttpResponse<TResponse>> {
    const response = await this.getClient().get<TResponse>(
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
    const response = await this.getClient().post<TResponse>(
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
    const response = await this.getClient().put<TResponse>(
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
    const response = await this.getClient().patch<TResponse>(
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
    const response = await this.getClient().delete<TResponse>(
      url,
      mapRequestConfig(config)
    );
    return mapResponse(response);
  }
}
