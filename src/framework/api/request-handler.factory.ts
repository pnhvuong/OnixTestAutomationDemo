import { APIRequestContext } from '@playwright/test';

import { ApiLogger } from './api-logger';
import { ApiAuthentication } from './auth/api-authentication';
import { RequestHandler } from './request-handler';

export class RequestHandlerFactory {
  public constructor(
    private readonly requestContext: APIRequestContext,
    private readonly baseUrl: string,
    private readonly logger: ApiLogger,
  ) {}

  public create(authentication?: ApiAuthentication): RequestHandler {
    return new RequestHandler(this.requestContext, this.baseUrl, this.logger, authentication);
  }
}
