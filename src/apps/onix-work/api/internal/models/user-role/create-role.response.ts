export interface CreateRoleResponse {
  IsSuccess: boolean;
  Code: number;
  Log: string | null;

  Data: {
    IsHidden: boolean;
    UserRoleId: number;
    CompanyId: number;
    Description: string;
  };
}
