import { runtimeConfig } from '@framework/config/runtime.config';
import { BaseFlow } from '@framework/core/base.flow';
import { WaitUtil } from '@framework/utils/wait.util';
import { expect, Page, test } from '@playwright/test';
import { ApplicationAccessResult } from '@shared/models/auth/application-access-result';
import {
  LoginEmailStepResult,
  LoginPasswordStepResult,
  LoginTwoFactorStepResult,
} from '@shared/models/auth/login-step-result';
import { LoginPage } from '@shared/pages/auth/login.page';
import { PostLoginHandler } from './post-login-handler';

interface LoginRetryState {
  rateLimitRetries: number;
}

interface LoginOptions {
  openLoginPage?: boolean;
}

export class LoginFlow extends BaseFlow {
  private static readonly MAX_ATTEMPTS = 3;
  private static readonly MAX_RATE_LIMIT_RETRIES = 1;
  private static readonly POST_LOGIN_TRANSITION_TIMEOUT_MS = 60_000;

  private readonly loginPage: LoginPage;

  constructor(
    page: Page,
    private readonly postLoginHandler: PostLoginHandler,
  ) {
    super(page);

    this.loginPage = new LoginPage(page);
  }

  public async login(
    email: string,
    password: string,
    options: LoginOptions = {},
  ): Promise<ApplicationAccessResult> {
    return await test.step('Log in with credentials', async () => {
      const retryState = { rateLimitRetries: 0 };

      if (options.openLoginPage !== false) {
        await this.loginPage.open();
      } else {
        await this.loginPage.verifyIsCurrentPage();
        await this.loginPage.waitUntilLoaded();
      }

      await this.performEmailStep(email, retryState);

      const passwordStepResult = await this.performPasswordStep(password, retryState);

      await this.handlePasswordStepResult(passwordStepResult);

      return this.handlePostLogin();
    });
  }

  private async performEmailStep(email: string, retryState: LoginRetryState): Promise<void> {
    const loginForm = this.loginPage.loginForm;

    await loginForm.waitForEmailStepLoaded();

    for (let attempt = 1; attempt <= LoginFlow.MAX_ATTEMPTS; attempt++) {
      await loginForm.inputEmail(email);
      await loginForm.clickContinueButton();

      const result = await WaitUtil.tryWaitForResult(() => this.getCurrentEmailStepResult());
      switch (result) {
        case LoginEmailStepResult.PASSWORD_STEP:
          return;

        case LoginEmailStepResult.INVALID_EMAIL:
          throw new Error(`Invalid email: ${email}`);

        case LoginEmailStepResult.OFFLINE_DIALOG:
          await this.dismissOfflineDialog();
          continue;

        case LoginEmailStepResult.RATE_LIMIT:
          await this.handleRateLimit('Email', attempt, retryState);
          continue;

        case null:
          continue;

        default:
          throw new Error(`Unsupported email step result: '${String(result)}'`);
      }
    }
    throw new Error(
      `Email step had no result after ${LoginFlow.MAX_ATTEMPTS} attempts. ` +
        'Identity Server ignored Continue or did not show the password step.',
    );
  }

  private async getCurrentEmailStepResult(): Promise<LoginEmailStepResult | null> {
    const loginForm = this.loginPage.loginForm;

    if (await loginForm.isPasswordStepVisible()) {
      return LoginEmailStepResult.PASSWORD_STEP;
    }

    if (await loginForm.isEmailRateLimitMessageVisible()) {
      return LoginEmailStepResult.RATE_LIMIT;
    }

    if (await this.loginPage.offlineDialog.isDisplayed()) {
      return LoginEmailStepResult.OFFLINE_DIALOG;
    }

    if (await loginForm.isInvalidEmailMessageVisible()) {
      return LoginEmailStepResult.INVALID_EMAIL;
    }

    return null;
  }

  private async dismissOfflineDialog(): Promise<void> {
    const dialog = this.loginPage.offlineDialog;
    if (!(await dialog.isDisplayed())) {
      return;
    }
    await dialog.dismiss();
  }

  private async handleRateLimit(
    step: 'Email' | 'Password',
    attempt: number,
    retryState: LoginRetryState,
  ): Promise<void> {
    if (attempt >= LoginFlow.MAX_ATTEMPTS) {
      throw new Error(`${step} step is rate-limited. No attempts remaining.`);
    }

    if (retryState.rateLimitRetries >= LoginFlow.MAX_RATE_LIMIT_RETRIES) {
      throw new Error(`${step} step is rate-limited. Maximum rate-limit retries exceeded.`);
    }

    retryState.rateLimitRetries++;

    await this.page.waitForTimeout(runtimeConfig.rateLimitCooldownMs);
  }

  private async performPasswordStep(
    password: string,
    retryState: LoginRetryState,
  ): Promise<LoginPasswordStepResult> {
    const loginForm = this.loginPage.loginForm;

    await loginForm.waitForPasswordStepLoaded();
    await loginForm.inputPassword(password);

    for (let attempt = 1; attempt <= LoginFlow.MAX_ATTEMPTS; attempt++) {
      await loginForm.clickSignInButton();

      const result = await this.waitForPasswordStepResult();
      switch (result) {
        case LoginPasswordStepResult.INVALID_CREDENTIAL:
          throw new Error('Login failed because credentials are invalid.');

        case LoginPasswordStepResult.RATE_LIMIT:
          await this.handleRateLimit('Password', attempt, retryState);
          break;

        case LoginPasswordStepResult.OFFLINE_DIALOG:
          await this.dismissOfflineDialog();
          continue;

        case LoginPasswordStepResult.TWO_FACTOR_STEP:
        case LoginPasswordStepResult.AUTHENTICATED:
          return result;

        default:
          throw new Error(`Unsupported password step result: '${String(result)}'`);
      }
    }

    throw new Error(
      `Password step exceeded the maximum number of attempts: ` + `${LoginFlow.MAX_ATTEMPTS}.`,
    );
  }

  private async waitForPasswordStepResult(
    timeoutMs: number = 10_000,
  ): Promise<LoginPasswordStepResult> {
    return await WaitUtil.waitForResult(() => this.getPasswordStepResult(), {
      timeout: timeoutMs,
      message: 'Failed to detect password step result',
    });
  }

  private async getPasswordStepResult(): Promise<LoginPasswordStepResult | null> {
    if (!this.loginPage.isCurrentPage()) {
      return LoginPasswordStepResult.AUTHENTICATED;
    }

    if (await this.loginPage.offlineDialog.isDisplayed()) {
      return LoginPasswordStepResult.OFFLINE_DIALOG;
    }

    const loginForm = this.loginPage.loginForm;

    if (await loginForm.isPasswordRateLimitMessageVisible()) {
      return LoginPasswordStepResult.RATE_LIMIT;
    }

    if (
      (await loginForm.isEmptyPasswordMessageVisible()) ||
      (await loginForm.isWrongCredentialMessageVisible())
    ) {
      return LoginPasswordStepResult.INVALID_CREDENTIAL;
    }

    if (
      (await loginForm.isSkipTwoFactorStepVisible()) ||
      (await loginForm.isRequireTwoFactorStepVisible()) ||
      (await loginForm.isSetupTwoFactorStepVisible())
    ) {
      return LoginPasswordStepResult.TWO_FACTOR_STEP;
    }

    return null;
  }

  private async handlePasswordStepResult(result: LoginPasswordStepResult): Promise<void> {
    switch (result) {
      case LoginPasswordStepResult.TWO_FACTOR_STEP:
        await this.handleTwoFactorStep();
        return;

      case LoginPasswordStepResult.AUTHENTICATED:
        return;

      default:
        throw new Error(
          `Unexpected password step result after processing: ` + `'${String(result)}'.`,
        );
    }
  }

  private async handleTwoFactorStep(): Promise<void> {
    const loginForm = this.loginPage.loginForm;

    const result = await this.waitForTwoFactorStepResult();
    switch (result) {
      case LoginTwoFactorStepResult.SKIP_2FA:
        await loginForm.clickSkipForXDaysButton();
        return;

      case LoginTwoFactorStepResult.REQUIRE_2FA:
        throw new Error('2FA is required. Automation cannot continue.');

      case LoginTwoFactorStepResult.SETUP_2FA:
        throw new Error('2FA setup is required. Automation cannot continue.');

      default:
        throw new Error(`Unsupported 2FA step result: '${String(result)}'.`);
    }
  }

  private async waitForTwoFactorStepResult(
    timeoutMs: number = 10_000,
  ): Promise<LoginTwoFactorStepResult> {
    return await WaitUtil.waitForResult(() => this.getTwoFactorResult(), {
      timeout: timeoutMs,
      message: 'Failed to detect 2FA step result',
    });
  }

  private async getTwoFactorResult(): Promise<LoginTwoFactorStepResult | null> {
    const loginForm = this.loginPage.loginForm;

    if (await loginForm.isSkipTwoFactorStepVisible()) {
      return LoginTwoFactorStepResult.SKIP_2FA;
    }

    if (await loginForm.isSetupTwoFactorStepVisible()) {
      return LoginTwoFactorStepResult.SETUP_2FA;
    }

    if (await loginForm.isRequireTwoFactorStepVisible()) {
      return LoginTwoFactorStepResult.REQUIRE_2FA;
    }

    return null;
  }

  private async handlePostLogin(): Promise<ApplicationAccessResult> {
    await this.waitForPostLoginTransition();

    return this.postLoginHandler.handle();
  }

  private async waitForPostLoginTransition(): Promise<void> {
    await expect
      .poll(
        async () => {
          return !this.loginPage.isCurrentPage();
        },
        {
          timeout: LoginFlow.POST_LOGIN_TRANSITION_TIMEOUT_MS,
          message: 'Failed to leave Login page after authentication',
        },
      )
      .toBeTruthy();
  }
}
