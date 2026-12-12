import type {
  HttpClient,
  HttpRequestConfig,
  HttpResponse,
} from "@/infrastructure/http";

export interface RecordedHttpRequest {
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  url: string;
  body?: unknown;
  config?: HttpRequestConfig;
}

type QueuedOutcome<T = unknown> =
  | { type: "response"; value: HttpResponse<T> }
  | { type: "error"; error: unknown };

export class MockHttpClient implements HttpClient {
  public readonly requests: RecordedHttpRequest[] = [];
  private readonly queue: QueuedOutcome[] = [];

  public enqueueResponse<T>(data: T, status = 200, headers: Record<string, string> = {}): this {
    this.queue.push({
      type: "response",
      value: { data, status, headers },
    });
    return this;
  }

  public enqueueError(error: unknown): this {
    this.queue.push({ type: "error", error });
    return this;
  }

  private async resolveNext<T>(request: RecordedHttpRequest): Promise<HttpResponse<T>> {
    this.requests.push(request);

    const next = this.queue.shift();
    if (!next) {
      throw new Error(
        `MockHttpClient received unexpected ${request.method} request to "${request.url}" with an empty queue.`
      );
    }

    if (next.type === "error") {
      throw next.error;
    }

    return next.value as HttpResponse<T>;
  }

  public get<TResponse>(
    url: string,
    config?: HttpRequestConfig
  ): Promise<HttpResponse<TResponse>> {
    return this.resolveNext<TResponse>({ method: "GET", url, config });
  }

  public post<TResponse, TBody = unknown>(
    url: string,
    body?: TBody,
    config?: HttpRequestConfig
  ): Promise<HttpResponse<TResponse>> {
    return this.resolveNext<TResponse>({ method: "POST", url, body, config });
  }

  public put<TResponse, TBody = unknown>(
    url: string,
    body?: TBody,
    config?: HttpRequestConfig
  ): Promise<HttpResponse<TResponse>> {
    return this.resolveNext<TResponse>({ method: "PUT", url, body, config });
  }

  public patch<TResponse, TBody = unknown>(
    url: string,
    body?: TBody,
    config?: HttpRequestConfig
  ): Promise<HttpResponse<TResponse>> {
    return this.resolveNext<TResponse>({ method: "PATCH", url, body, config });
  }

  public delete<TResponse>(
    url: string,
    config?: HttpRequestConfig
  ): Promise<HttpResponse<TResponse>> {
    return this.resolveNext<TResponse>({ method: "DELETE", url, config });
  }
}
