import { RequestHandler } from '@framework/api/request-handler';
import { CreateRoleResponse } from '../models/user-role/create-role.response';
import { CreatedRole } from '../models/user-role/created-role.model';
import { DeleteRoleResponse } from '../models/user-role/delete-role.response';

export class UserRoleInternalApiClient {
  constructor(private readonly createRequestHandler: () => RequestHandler) {}

  public async createRole(roleName: string): Promise<CreatedRole> {
    const response = await this.createRequestHandler()
      .path('/UserRole/AddNewRole')
      .body({ roleName })
      .post<CreateRoleResponse>(200);

    if (!response.IsSuccess) {
      throw new Error(
        `Failed to create role '${roleName}'. ` + (response.Log ?? 'Unknown API error.'),
      );
    }

    return {
      id: response.Data.UserRoleId,
      companyId: response.Data.CompanyId,
      name: response.Data.Description,
    };
  }

  public async deleteRole(roleId: number): Promise<void> {
    const response = await this.createRequestHandler()
      .path('/UserRole/DeleteUserRole')
      .body({ userRoleId: String(roleId) })
      .post<DeleteRoleResponse>(200);

    if (!response.IsSuccess) {
      throw new Error(
        `Failed to delete role '${roleId}'. ` + (response.Log ?? 'Unknown API error.'),
      );
    }
  }
}
