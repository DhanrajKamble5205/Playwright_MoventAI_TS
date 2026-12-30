import { test, expect } from "@playwright/test";
import HomePage_RegLogin from "../page-objects/register.login.obj";
import constants from "../../data/constants.json";
import { ramdomEmail } from '../helper/util';
/**
 * Register user test data
 */
test.describe("User Register", () => {
  test("Verify new user register with valid credentials", async ({ page }, testInfo) => {
    const registerUser = new HomePage_RegLogin(page);
    const envConfig = testInfo.project.use as any;
       
    await registerUser.registerNewUser(
      envConfig.baseURL,
      constants.USER_DETAILS.userName,
      await ramdomEmail(constants.USER_DETAILS.userName),
      constants.USER_DETAILS.password,
    );
    // validate
    await expect(page.getByRole("heading", { name: "Your account" })).toHaveText("Your account");
  });
});
