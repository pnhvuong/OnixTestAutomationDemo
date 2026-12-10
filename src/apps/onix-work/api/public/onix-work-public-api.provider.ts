import { ApiLogger } from '@framework/api/api-logger';
import { ApiKeyAuthentication } from '@framework/api/auth/api-key-authentication';
import { RequestHandlerFactory } from '@framework/api/request-handler.factory';
import { runtimeConfig } from '@framework/config/runtime.config';
import { OnixWorkApiKeyProvider } from '@onix-work/api/auth/onix-work-api-key.provider';
import { APIRequestContext } from '@playwright/test';
import { CompanyReference } from '@shared/models/company/company-reference';
import { DocumentTypePublicApiClient } from './clients/common/document-type-public-api.client';
import { EquipmentPublicApiClient } from './clients/equipment/equipment-public-api.client';
import { EquipmentPublicApiService } from './services/equipment-public-api.service';

type PublicApiClients = {
  documentType: DocumentTypePublicApiClient;
  equipment: EquipmentPublicApiClient;
};

type PublicApiServices = {
  equipment: EquipmentPublicApiService;
};

type PublicApiContext = {
  clients: PublicApiClients;
  services: PublicApiServices;
};

export class OnixWorkPublicApiProvider {
  private readonly requestHandlerFactory: RequestHandlerFactory;

  private readonly contextsByCompany = new Map<string, PublicApiContext>();

  constructor(requestContext: APIRequestContext, logger: ApiLogger) {
    this.requestHandlerFactory = new RequestHandlerFactory(
      requestContext,
      runtimeConfig.getOnixWorkApiBaseUrl(),
      logger,
    );
  }

  public withApiKey(company: CompanyReference): PublicApiContext {
    const cachedContext = this.contextsByCompany.get(company.key);

    if (cachedContext) {
      return cachedContext;
    }

    const authentication = new ApiKeyAuthentication(OnixWorkApiKeyProvider.getApiKey(company));

    const createRequestHandler = () => this.requestHandlerFactory.create(authentication);

    const clients: PublicApiClients = {
      documentType: new DocumentTypePublicApiClient(createRequestHandler),
      equipment: new EquipmentPublicApiClient(createRequestHandler),
    };

    const services: PublicApiServices = {
      equipment: new EquipmentPublicApiService(clients.equipment),
    };

    const context: PublicApiContext = {
      clients,
      services,
    };

    this.contextsByCompany.set(company.key, context);

    return context;
  }
}
