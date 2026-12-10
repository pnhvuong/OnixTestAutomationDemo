import { BasePage } from '@framework/ui/pages/base.page';
import { LoginFormComponent } from '@shared/components/auth/login-form.component';
import { OfflineDialogComponent } from '@shared/components/auth/offline-dialog.component';
import { AuthRoutes } from '@shared/constants/auth-routes';

export class LoginPage extends BasePage {
  protected override readonly path = AuthRoutes.LOGIN;

  public get loginForm(): LoginFormComponent {
    return new LoginFormComponent(this.page.locator(LoginFormComponent.LOCATOR));
  }

  public get offlineDialog(): OfflineDialogComponent {
    return new OfflineDialogComponent(this.page.locator(OfflineDialogComponent.LOCATOR));
  }

  public async open(): Promise<void> {
    await super.navigateTo('/');

    await this.verifyIsCurrentPage();
  }

  public async waitUntilLoaded(): Promise<void> {
    await this.loginForm.waitForEmailStepLoaded();
  }
}
