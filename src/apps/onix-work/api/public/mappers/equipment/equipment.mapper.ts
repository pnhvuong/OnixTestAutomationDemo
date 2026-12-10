import { CreatedEquipment } from '@onix-work/models/equipment/created-equipment';
import { CreateUniqueEquipmentData } from '@onix-work/models/equipment/creation/create-unique-equipment-data';
import { GetEquipmentResponse } from '../../models/equipment/get-equipment.response';

export class EquipmentMapper {
  private constructor() {}

  public static toCreatedEquipment(
    response: GetEquipmentResponse,
    creationData: CreateUniqueEquipmentData,
  ): CreatedEquipment {
    if (creationData.product && response.productId !== creationData.product.id) {
      throw new Error(
        `Created equipment '${response.equipmentId}' has unexpected product. ` +
          `Expected '${creationData.product.id}', received '${response.productId}'.`,
      );
    }

    return {
      apiId: response.equipmentId,
      globalId: response.globalId,
      equipmentIdentifier: this.resolveEquipmentIdentifier(response),

      owner: creationData.owner,
      supplier: creationData.supplier,
      location: creationData.location,
      area: creationData.area,
      product: creationData.product,
      controlCategory: creationData.controlCategory,
    };
  }

  private static resolveEquipmentIdentifier(response: GetEquipmentResponse): string {
    const equipmentIdentifier =
      response.ownerEquipmentId?.trim() ||
      response.serialNumber?.trim() ||
      response.batchNo?.trim() ||
      response.productNo?.trim();

    if (!equipmentIdentifier) {
      throw new Error(
        `Unable to resolve equipment identifier ` +
          `for equipment API ID '${response.equipmentId}'.`,
      );
    }

    return equipmentIdentifier;
  }
}
