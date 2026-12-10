import { RequestHandler } from '@framework/api/request-handler';

export abstract class BaseApiClient {
  constructor(protected readonly createRequestHandler: () => RequestHandler) {}
}
