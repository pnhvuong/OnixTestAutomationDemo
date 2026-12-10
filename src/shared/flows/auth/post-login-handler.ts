import { ApplicationAccessResult } from '../../models/auth/application-access-result';

export interface PostLoginHandler {
  handle(): Promise<ApplicationAccessResult>;
}
