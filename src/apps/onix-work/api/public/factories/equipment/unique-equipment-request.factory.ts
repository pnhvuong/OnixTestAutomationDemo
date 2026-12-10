import { CreateUniqueEquipmentData } from '@onix-work/models/equipment/creation/create-unique-equipment-data';
import { EQUIPMENT_ACTIVE_STATUS_IDS } from '../../mappers/equipment/equipment-active-status.mapping';
import { CreateEquipmentRequest } from '../../models/equipment/create-equipment.request';

export class UniqueEquipmentRequestFactory {
  private constructor() {}

  public static create(data: CreateUniqueEquipmentData): CreateEquipmentRequest {
    this.validate(data);

    return {
      importId: data.importId,

      serialNumber: data.serialNumber ?? '',
      batchNo: data.batchNo ?? '',
      ownerEquipmentId: data.ownerEquipmentId,

      companySupplier: data.supplier.id,
      companyOwner: data.owner.id,
      producer: data.producer,
      dealer: data.dealer,

      locationId: data.location?.id,
      areaId: data.area?.id,
      placement: data.placement,

      activeStatusId: EQUIPMENT_ACTIVE_STATUS_IDS[data.activeStatusId ?? 'active'],

      productId: data.product?.id,
      controlCategoryId: data.controlCategory?.id ?? 0,

      wll: data.wll,
      swl: data.swl,
      type: data.type,
      model: data.model,
      producedAccTo: data.producedAccTo,
      producedYear: data.producedYear,
      keyword: data.keyword,
      certificate: data.certificate,
      certifiedBy: data.certifiedBy,
      certificateDate: data.certificateDate,
      certificateExpiry: data.certificateExpiry,
      comment: data.comment,
    };
  }

  private static validate(data: CreateUniqueEquipmentData): void {
    this.validateIdentifier(data);
    this.validateLocation(data);
    this.validateProduct(data);
  }

  private static validateIdentifier(data: CreateUniqueEquipmentData): void {
    if (!data.serialNumber?.trim() && !data.batchNo?.trim()) {
      throw new Error('Unique equipment requires either a serial number or batch number.');
    }
  }

  private static validateLocation(data: CreateUniqueEquipmentData): void {
    if (!data.location) {
      return;
    }

    if (data.location.companyKey !== data.owner.key) {
      throw new Error(
        `Location '${data.location.name}' belongs to company ` +
          `'${data.location.companyKey}', but equipment owner is ` +
          `'${data.owner.name}'.`,
      );
    }
  }

  private static validateProduct(data: CreateUniqueEquipmentData): void {
    if (data.product && (!Number.isSafeInteger(data.product.id) || data.product.id <= 0)) {
      throw new Error(`Product '${data.product.name}' has an invalid ID: '${data.product.id}'.`);
    }
  }
}
