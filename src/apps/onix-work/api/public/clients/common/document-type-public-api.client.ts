import { ApiResult } from '@framework/api/api-result';
import { BaseApiClient } from '@framework/api/base-api.client';

export class DocumentTypePublicApiClient extends BaseApiClient {
  public async getDocumentTypesResponse<TBody = unknown>(
    languageCode?: number,
  ): Promise<ApiResult<TBody>> {
    return this.createRequestHandler()
      .path('v1/company/document-types')
      .params(languageCode === undefined ? {} : { languageCode })
      .getResponse<TBody>();
  }
}
