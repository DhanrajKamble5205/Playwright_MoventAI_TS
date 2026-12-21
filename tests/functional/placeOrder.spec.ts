import { test, expect } from "@playwright/test";
import HomePage_RegLogin from "../page-objects/register.login.obj";
import { log } from "../helper/logger";
import ProdOrder from "../page-objects/orderProd";
import TestData from "../../data/test-data";
import { takeFullPageScreenshot } from "../helper/pw-helper";

/**
 * Place order functionality
 * 1. Login user with valid cred
 * 2. place orde to buy product and verify order placed.
 */

let envConfig: any = null;
let homePage: any = null;
let data = TestData.orderDetails()[0];
test.describe("Validating the user successful Login ", async () => {
  test.beforeEach("Login User account", async ({ page }, testInfo) => {
    envConfig = testInfo.project.use as any;
    homePage = new HomePage_RegLogin(page);

    await homePage.loginToMoventAiApp(
      envConfig.baseURL,
      process.env.MOVE_USERNAME,
      process.env.MOVE_PASSWORD,
    );
    await expect(homePage.yourAccountHeading).toBeVisible();
    await expect(homePage.logoutBtn).toBeVisible();
  });

  test("Verify user Place e2e order succesfully", async ({ page }) => {
    const plcaeOrder = new ProdOrder(page);
    await log("info", "Placing order to buy a product!");
    await plcaeOrder.placeOrderE2e(
      data.address,
      data.username,
      data.city,
      data.state,
      data.zipcode,
      data.country,
      data.cardNum,
      data.cardExpery,
      data.carCvv,
    );

    await takeFullPageScreenshot(page, "Product sccessfully placed");
  });
});
