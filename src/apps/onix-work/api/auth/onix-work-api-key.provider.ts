import { COMPANY_KEYS } from '@shared/models/company/company-key';
import { CompanyReference } from '@shared/models/company/company-reference';

export class OnixWorkApiKeyProvider {
  private constructor() {}

  public static getApiKey(company: CompanyReference): string {
    const environmentVariableName = this.getEnvironmentVariableName(company);

    const apiKey = process.env[environmentVariableName]?.trim();

    if (!apiKey) {
      throw new Error(
        `Default Public API key is not configured ` +
          `for company '${company.name}' (${company.key}) ` +
          `in environment '${environmentVariableName}'.`,
      );
    }

    return apiKey;
  }

  private static getEnvironmentVariableName(company: CompanyReference): string {
    switch (company.key) {
      case COMPANY_KEYS.SUPPLIER:
        return 'ONIX_WORK_SUPPLIER_DEFAULT_API_KEY';

      case COMPANY_KEYS.OWNER_1:
        return 'ONIX_WORK_OWNER1_DEFAULT_API_KEY';

      case COMPANY_KEYS.OWNER_2:
        return 'ONIX_WORK_OWNER2_DEFAULT_API_KEY';

      case COMPANY_KEYS.INSPECTOR:
        return 'ONIX_WORK_INSPECTOR_DEFAULT_API_KEY';

      case COMPANY_KEYS.PERFORMANCE_1:
        return 'ONIX_WORK_PERFORMANCE1_DEFAULT_API_KEY';

      default:
        throw new Error(
          `Default Public API key is not supported ` +
            `for company '${company.name}' (${company.key}).`,
        );
    }
  }
}
