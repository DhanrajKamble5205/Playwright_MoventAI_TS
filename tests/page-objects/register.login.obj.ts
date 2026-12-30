import { expect, type Locator, type Page } from "@playwright/test";
import { log } from "../helper/logger";
import BasePage from "./basePage";

export default class HomePage_RegLogin extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // using getter setter
  /** Element */

  get heading() {
    return this.page.getByRole("heading");
  }
  get loginTab() {
    return this.page.getByRole("main").getByRole("link", { name: "Log in" });
  }
  get submitLoginBtn() {
    return this.page.getByTestId("btn-submit");
  }
  get emailInputBox() {
    return this.page.getByTestId("input-email");
  }
  get passwordInputBox() {
    return this.page.getByTestId("input-password");
  }
  get yourAccountHeading() {
    return this.page.getByRole("heading", { name: "Your account" });
  }
  get logoutBtn() {
    return this.page.getByTestId("btn-logout");
  }
  get errorMsgLable() {
    return this.page.getByTestId("error-message");
  }
  get registerLink() {
    return this.page.getByRole("link", { name: "Register" });
  }
  get inputName() {
    return this.page.getByTestId("input-name");
  }
  get isAccountEmail() {
    return this.page.getByTestId("account-email");
  }
  get createAccountBtn() {
    return this.page.getByTestId("btn-submit");
  }
  get createAccountHeading() {
    return this.page.getByRole("heading", { name: "Create your account" });
  }

  /** Actions */
  // Register New user with UserName, emailId, and Password
  async registerNewUser(url: string, username: string, email: string, password: string) {
    await this.navigateTo(url!);
    await expect(this.page).toHaveURL(url!);

    await this.click(this.registerLink);
    await expect(this.createAccountHeading).toBeVisible();
    await expect(this.createAccountBtn).toBeVisible();
    await this.typeinto(this.inputName, username);
    await this.typeinto(this.emailInputBox, email);
    await this.typeinto(this.passwordInputBox, password);
    await this.click(this.createAccountBtn);

    await expect(this.isAccountEmail).toBeVisible();
    const receivedEmail = await this.isAccountEmail.textContent();
    await log("info", `Received Email ID: ${JSON.stringify(receivedEmail)}`);

    await expect(this.isAccountEmail).toHaveText(email);
    expect(this.logoutBtn).toBeVisible();

    await log("info", "User registered successfully...");
  }

  // Verify user is loging successfull with existing credentials.
  async loginToMoventAiApp(url: string, username: string, password: string) {
    await this.navigateTo(url!);
    await expect(this.page).toHaveURL(url!);
    await expect(this.heading).toContainText("Welcome to the moventAI Practice App");

    await this.click(this.loginTab);
    await expect(this.submitLoginBtn).toBeVisible();
    await this.typeinto(this.emailInputBox, username!);
    await this.typeinto(this.passwordInputBox, password!);
    await this.click(this.submitLoginBtn);
  }
}
