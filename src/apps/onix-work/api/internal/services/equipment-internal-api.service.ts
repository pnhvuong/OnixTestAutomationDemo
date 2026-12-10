import { EquipmentInternalApiClient } from '../clients/equipment-internal-api.client';

export class EquipmentInternalApiService {
  constructor(private readonly client: EquipmentInternalApiClient) {}

  public async deleteEquipment(equipmentId: number): Promise<void> {
    const response = await this.client.deleteEquipmentBatch([equipmentId]);

    if (response.IsError) {
      throw new Error(`Failed to delete equipment '${equipmentId}': ${response.ErrorMessage}`);
    }

    if (!response.RemovedEquipmentIds.includes(equipmentId)) {
      throw new Error(`Equipment '${equipmentId}' was not confirmed as deleted.`);
    }
  }
}
