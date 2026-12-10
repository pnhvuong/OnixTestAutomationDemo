import { ApiAuthentication } from './api-authentication';

export class ApiKeyAuthentication implements ApiAuthentication {
  public constructor(private readonly apiKey: string) {}

  public async getHeaders(): Promise<Record<string, string>> {
    return {
      Authorization: `Key ${this.apiKey}`,
    };
  }
}
