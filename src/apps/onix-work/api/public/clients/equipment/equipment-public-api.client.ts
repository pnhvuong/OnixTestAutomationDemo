import { ApiResult } from '@framework/api/api-result';
import { BaseApiClient } from '@framework/api/base-api.client';
import { CreateEquipmentRequest } from '../../models/equipment/create-equipment.request';
import { GetEquipmentResponse } from '../../models/equipment/get-equipment.response';

const EQUIPMENT_PATH = '/v1/equipment';

export class EquipmentPublicApiClient extends BaseApiClient {
  public async createEquipment(requestBody: CreateEquipmentRequest): Promise<number> {
    return await this.createRequestHandler()
      .path(EQUIPMENT_PATH)
      .body(requestBody)
      .post<number>(200);
  }

  public async getEquipment(equipmentId: number): Promise<GetEquipmentResponse> {
    return this.createRequestHandler()
      .path(`${EQUIPMENT_PATH}/${equipmentId}`)
      .get<GetEquipmentResponse>(200);
  }

  public async getEquipmentResponse<TBody = unknown>(
    equipmentId: number,
  ): Promise<ApiResult<TBody>> {
    return this.createRequestHandler()
      .path(`${EQUIPMENT_PATH}/${equipmentId}`)
      .getResponse<TBody>();
  }
}
