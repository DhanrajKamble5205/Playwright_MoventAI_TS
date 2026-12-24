import { test, expect } from "@playwright/test";
import { request } from "node:http";
import { log } from "../helper/logger";
import TestData from "../../data/test-data";
import constants from "../../data/constants.json";

test.describe("Post api request", () => {
  test("User Post data request", async ({ request }, testInfo) => {
    // will go to test.config
    const envConfig = testInfo.project.use as any;
    const payload = TestData.apiUsersCreation()[0];

    const response = await request.post(
      `${envConfig.reqResApiURL}${constants.REQ_RES_API_ENDPOINT.api_Post!}`,
      {
        headers: {
          // .env
          "x-api-key": process.env.REQ_REQ_API_KEY!,
        },
        data: payload,
      },
    );

    expect(response.status()).toBe(201);

    const resJsonData = await response.json();
    const resdata = JSON.stringify(resJsonData);
    await log("info", `Response Data: ${resdata}`);
  });
});
