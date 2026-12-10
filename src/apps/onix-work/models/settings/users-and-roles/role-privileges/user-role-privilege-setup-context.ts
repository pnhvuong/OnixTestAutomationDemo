import { CreatedRole } from '@onix-work/api/internal/models/user-role/created-role.model';
import { CompanyReference } from '@shared/models/company/company-reference';

export interface UserRolePrivilegeSetupContext {
  company: CompanyReference;
  userEmail: string;
  createdRole: CreatedRole;
}
