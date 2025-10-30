import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {
  // Define selectors
  readonly userNameInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly errorMessage: Locator;
  readonly loginForm: Locator;

  // Init selectors using constructor
  constructor(page: Page) {
    super(page);
    this.userNameInput = page.locator("#user_login");
    this.passwordInput = page.locator("#user_password");
    this.submitButton = page.getByRole("button", { name: "Sign in" });
    this.errorMessage = page.locator(".alert-error");
    this.loginForm = page.locator("#login_form");
  }

  // Define Login Page methods
  async login(username: string, password: string) {
    await this.userNameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async snapshotLoginForm() {
    // await expect(this.loginForm.screenshot()).toMatchSnapshot("login-form.png")
    await this.loginForm.screenshot({ path: "img/login-form.png"});
    await this.page.screenshot({ path: "img/fullPageLoginForm.png", fullPage: true });
  }

  async snapshotErrorMessage() {
    await this.errorMessage.screenshot({path: "img/login-error.png"});
    await this.page.screenshot({ path: "img/fullPageLoginError.png", fullPage: true });
  }
}
