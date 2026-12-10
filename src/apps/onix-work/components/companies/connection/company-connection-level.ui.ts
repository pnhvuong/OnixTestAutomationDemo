import { CompanyConnectionLevel } from '@onix-work/models/company/connection/company-connection-level';

const CONNECTION_LEVEL_BY_LABEL: Record<string, CompanyConnectionLevel> = {
  'No access': CompanyConnectionLevel.NO_ACCESS,
  Supplier: CompanyConnectionLevel.SUPPLIER,
  'Read-only': CompanyConnectionLevel.READ_ONLY,
  Inspector: CompanyConnectionLevel.INSPECTOR,
};

export function parseCompanyConnectionLevel(label: string): CompanyConnectionLevel {
  const level = CONNECTION_LEVEL_BY_LABEL[label.trim()];

  if (!level) {
    throw new Error(`Unknown company connection level '${label}'.`);
  }

  return level;
}
