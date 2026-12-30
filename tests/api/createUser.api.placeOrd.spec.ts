import { test, expect } from "@playwright/test";
import constants from "../../data/constants.json";
import TestData from "../../data/test-data";
import { log } from "../helper/logger";
import { generateAllureReport } from "../helper/global-teardown";
import ProdOrder from "../page-objects/orderProd";
import BasePage from "../page-objects/basePage";

test.describe("Create user", async () => {
  let genEmailID: any;
  let envConfig: any;
  let data = TestData.orderDetails()[0];

  test.beforeEach("Create user using post api request", async ({ request }, testInfo) => {
    envConfig = testInfo.project.use as any;

    const payload = TestData.apiUsersCreation()[0];
    const res = await request.post(
      `${envConfig.baseURL}${constants.MOVENT_API_ENDPOINT.register_User_Post_api}`,
      {
        headers: {
          "Content-Type": "application/json; charset=utf-8",
        },
        data: payload,
      },
    );

    expect(res.status()).toBe(201);
    const resJson = await res.json();
    genEmailID = resJson.email;
    await log("info", `Generated Email: ${genEmailID}`);
  });

  test("Login user with created credential and place order", async ({ page }) => {
    const res = await page.request.post(
      `${envConfig.baseURL}${constants.MOVENT_API_ENDPOINT.login_Post_api}`,
      {
        data: {
          email: genEmailID,
          password: TestData.apiUsersCreation()[0].password,
        },
      },
    );
    expect(res.status()).toBe(200);
    await log("info", `Login succesfull`);

    /** Place an order */
    const plcaeOrder = new ProdOrder(page);
    const basepage = new BasePage(page);

    await log("info", "Placing order to buy a product!");
    await basepage.navigateTo(envConfig.baseURL);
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
  });
  // Generate Allure report
  await generateAllureReport();
});
