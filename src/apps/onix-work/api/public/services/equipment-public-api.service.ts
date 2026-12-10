import { test } from '@playwright/test';

import { CreatedEquipment } from '@onix-work/models/equipment/created-equipment';
import { CreateUniqueEquipmentData } from '@onix-work/models/equipment/creation/create-unique-equipment-data';
import { EquipmentPublicApiClient } from '../clients/equipment/equipment-public-api.client';
import { UniqueEquipmentRequestFactory } from '../factories/equipment/unique-equipment-request.factory';
import { EquipmentMapper } from '../mappers/equipment/equipment.mapper';

export class EquipmentPublicApiService {
  constructor(private readonly client: EquipmentPublicApiClient) {}

  public async createUniqueEquipment(data: CreateUniqueEquipmentData): Promise<CreatedEquipment> {
    return test.step('Create unique equipment via Public API', async () => {
      const createEquipmentRequest = UniqueEquipmentRequestFactory.create(data);

      const equipmentApiId = await this.client.createEquipment(createEquipmentRequest);

      if (!Number.isInteger(equipmentApiId) || equipmentApiId <= 0) {
        throw new Error(`Invalid created Equipment API ID: '${equipmentApiId}'.`);
      }

      const equipmentResponse = await this.client.getEquipment(equipmentApiId);

      if (equipmentResponse.equipmentId !== equipmentApiId) {
        throw new Error(
          `Equipment ID mismatch. ` +
            `Created '${equipmentApiId}', retrieved '${equipmentResponse.equipmentId}'.`,
        );
      }

      return EquipmentMapper.toCreatedEquipment(equipmentResponse, data);
    });
  }
}
