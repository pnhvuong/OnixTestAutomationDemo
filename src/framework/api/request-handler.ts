import { APIRequestContext, APIResponse, errors, test } from '@playwright/test';
import { ApiLogger } from './api-logger';
import { ApiResult } from './api-result';
import { ApiAuthentication } from './auth/api-authentication';

export class RequestHandler {
  private baseUrl?: string;
  private requestPath = '';
  private queryParams: Record<string, string | number | boolean> = {};
  private requestHeaders: Record<string, string> = {};
  private requestBody: unknown;
  private omitAuthentication = false;

  public constructor(
    private readonly requestContext: APIRequestContext,
    private readonly defaultBaseUrl: string,
    private readonly logger: ApiLogger,
    private readonly authentication?: ApiAuthentication,
  ) {}

  public withBaseUrl(baseUrl: string) {
    this.baseUrl = baseUrl;
    return this;
  }

  public path(path: string) {
    this.requestPath = path;
    return this;
  }

  public params(params: Record<string, string | number | boolean>) {
    this.queryParams = params;
    return this;
  }

  public headers(headers: Record<string, string>) {
    this.requestHeaders = headers;
    return this;
  }

  public body(body: object) {
    this.requestBody = body;
    return this;
  }

  public clearAuth() {
    this.omitAuthentication = true;
    return this;
  }

  public async get<TResponse>(expectedStatus: number): Promise<TResponse> {
    const result = await this.getResponse<TResponse>();

    this.validateStatusCode(result.status, expectedStatus);

    return result.body;
  }

  public async post<TResponse>(expectedStatus: number): Promise<TResponse> {
    const result = await this.postResponse<TResponse>();

    this.validateStatusCode(result.status, expectedStatus);

    return result.body;
  }

  public async getResponse<TBody = unknown>(): Promise<ApiResult<TBody>> {
    return this.execute<TBody>('GET');
  }

  public async postResponse<TBody = unknown>(): Promise<ApiResult<TBody>> {
    return this.execute<TBody>('POST');
  }

  private async execute<TBody>(method: 'GET' | 'POST'): Promise<ApiResult<TBody>> {
    try {
      const url = this.buildUrl();
      const endpoint = new URL(url).pathname;
      const headers = await this.buildHeaders();
      const body = this.requestBody;

      return await test.step(`${method} ${endpoint}`, async () => {
        this.logger.logRequest(method, endpoint);

        const request =
          method === 'GET'
            ? this.requestContext.get(url, {
                headers,
                failOnStatusCode: false,
              })
            : this.requestContext.post(url, {
                headers,
                data: body,
                failOnStatusCode: false,
              });

        const response = await request.catch((error: unknown) => {
          // Playwright request errors can include raw HTTP headers in the call log.
          if (error instanceof errors.TimeoutError) {
            throw new errors.TimeoutError(`API request timed out: ${method} ${endpoint}`);
          }

          throw new Error(`API request failed before receiving a response: ${method} ${endpoint}`);
        });
        return await this.handleResponse<TBody>(response);
      });
    } finally {
      this.resetRequestState();
    }
  }

  private async handleResponse<TBody>(response: APIResponse): Promise<ApiResult<TBody>> {
    const status = response.status();
    this.logger.logResponse(status);
    const body = await this.parseResponse(response);

    return {
      status,
      headers: response.headers(),
      body: body as TBody,
    };
  }

  private async parseResponse(response: APIResponse): Promise<unknown> {
    const text = await response.text();

    if (!text) {
      return undefined;
    }

    try {
      return JSON.parse(text);
    } catch {
      return text;
    }
  }

  private buildUrl() {
    const baseUrl = this.baseUrl ?? this.defaultBaseUrl;

    const normalizedBaseUrl = baseUrl.replace(/\/+$/, '');
    const normalizedPath = this.requestPath.replace(/^\/+/, '');

    const url = new URL(`${normalizedBaseUrl}/${normalizedPath}`);

    for (const [key, value] of Object.entries(this.queryParams)) {
      url.searchParams.append(key, String(value));
    }

    return url.toString();
  }

  private async buildHeaders(): Promise<Record<string, string>> {
    if (this.omitAuthentication) {
      return {
        ...this.requestHeaders,
      };
    }

    const authenticationHeaders = await this.authentication?.getHeaders();

    return {
      ...authenticationHeaders,
      ...this.requestHeaders,
    };
  }

  private validateStatusCode(actualStatus: number, expectedStatus: number): void {
    if (actualStatus === expectedStatus) {
      return;
    }

    throw new Error(
      `Expected status code ${expectedStatus}, ` +
        `but got ${actualStatus}.\n\n` +
        `Recent API Activity:\n${this.logger.getRecentLogs()}`,
    );
  }

  private resetRequestState() {
    this.requestBody = undefined;
    this.requestHeaders = {};
    this.baseUrl = undefined;
    this.requestPath = '';
    this.queryParams = {};
    this.omitAuthentication = false;
  }
}
