export type GetEquipmentResponse = {
  equipmentId: number;
  globalId: string;
  importId: string | null;

  serialNumber: string | null;
  batchNo: string | null;
  ownerEquipmentId: string | null;

  companySupplier: number;
  producer: string | null;
  dealer: string | null;
  companyOwner: number;

  locationId: number | null;
  areaId: number | null;
  placement: string | null;

  activeStatusId: number;
  status: number;

  productId: number | null;
  productNo: string | null;
  controlCategoryId: number | null;

  wll: string | null;
  swl: string | null;

  type: string | null;
  model: string | null;
  producedAccTo: string | null;
  producedYear: string | null;

  keyword: string | null;

  certificate: string | null;
  certifiedBy: string | null;
  certificateDate: string | null;
  certificateExpiry: string | null;

  nextMandatoryControlDue: string | null;
  nextPreventiveDue: string | null;
  nextOperatorDue: string | null;
  issueDueDate: string | null;

  comment: string | null;

  quantity: number;
  quantityUsage: number;
};
