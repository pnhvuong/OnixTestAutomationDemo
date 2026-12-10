import { UserRoleInternalApiClient } from '../clients/user-role-internal-api.client';
import { CreatedRole } from '../models/user-role/created-role.model';

export class UserRoleInternalApiService {
  constructor(private readonly client: UserRoleInternalApiClient) {}

  public async createRole(roleName: string): Promise<CreatedRole> {
    return this.client.createRole(roleName);
  }

  public async deleteRole(role: CreatedRole): Promise<void> {
    await this.client.deleteRole(role.id);
  }
}
