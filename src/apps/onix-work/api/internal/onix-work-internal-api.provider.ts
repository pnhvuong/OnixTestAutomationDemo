import type { APIRequestContext } from '@playwright/test';

import { ApiLogger } from '@framework/api/api-logger';
import { RequestHandlerFactory } from '@framework/api/request-handler.factory';

import { CompetencyRequirementInternalApiClient } from './clients/competency-requirement-internal-api.client';
import { EquipmentInternalApiClient } from './clients/equipment-internal-api.client';
import { UserRoleInternalApiClient } from './clients/user-role-internal-api.client';
import { CompetencyRequirementInternalApiService } from './services/competency-requirement-internal-api.service';
import { EquipmentInternalApiService } from './services/equipment-internal-api.service';
import { UserRoleInternalApiService } from './services/user-role-internal-api.service';

export class OnixWorkInternalApiProvider {
  public readonly userRoleService: UserRoleInternalApiService;
  public readonly competencyRequirementService: CompetencyRequirementInternalApiService;
  public readonly equipmentService: EquipmentInternalApiService;

  constructor(requestContext: APIRequestContext, baseUrl: string, logger: ApiLogger) {
    const requestHandlerFactory = new RequestHandlerFactory(
      requestContext,
      new URL(baseUrl).origin,
      logger,
    );

    const createRequestHandler = () => requestHandlerFactory.create();

    this.userRoleService = new UserRoleInternalApiService(
      new UserRoleInternalApiClient(createRequestHandler),
    );

    this.competencyRequirementService = new CompetencyRequirementInternalApiService(
      new CompetencyRequirementInternalApiClient(createRequestHandler),
    );

    this.equipmentService = new EquipmentInternalApiService(
      new EquipmentInternalApiClient(createRequestHandler),
    );
  }
}
