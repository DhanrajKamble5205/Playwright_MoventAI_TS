import { test, expect } from "@playwright/test";
import HomePage from "../page-objects/register.login.obj";
import { log } from "../helper/logger";

/**
 * Login user with existing credentials
 */
let envConfig: any = null;
let homePage: any = null;

test.describe("Validating the user successful Login ", async () => {
  test.beforeEach("Login User account", async ({ page }, testInfo) => {
    envConfig = testInfo.project.use as any;
    homePage = new HomePage(page);
  });

  test("POM: Login with valid cred and reached to Home page", async () => {
    await homePage.loginToMoventAiApp(
      envConfig.baseURL,
      process.env.MOVE_USERNAME,
      process.env.MOVE_PASSWORD,
    );

    await expect(homePage.yourAccountHeading).toBeVisible();
    await expect(homePage.logoutBtn).toBeVisible();
    await log("info", "Login successfully....");
  });

  test("POM: Login with wrong cred and erro message", async () => {
    await homePage.loginToMoventAiApp(envConfig.baseURL, "newUser", "wrongPassword");

    await expect(homePage.errorMsgLable).toContainText("Invalid credentials");
    await log("info", "Login unSuccessfully - Invalid credentials");
  });
});
