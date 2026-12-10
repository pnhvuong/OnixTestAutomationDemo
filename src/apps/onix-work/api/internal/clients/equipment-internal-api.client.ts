import { RequestHandler } from '@framework/api/request-handler';
import { DeleteEquipmentBatchResponse } from '../models/equipment/delete-equipment-batch.response';

export class EquipmentInternalApiClient {
  constructor(private readonly createRequestHandler: () => RequestHandler) {}

  public async deleteEquipmentBatch(equipmentIds: number[]): Promise<DeleteEquipmentBatchResponse> {
    return this.createRequestHandler()
      .path('/Equipment/deleteEquipments')
      .body({ equipmentIds })
      .post<DeleteEquipmentBatchResponse>(200);
  }
}
