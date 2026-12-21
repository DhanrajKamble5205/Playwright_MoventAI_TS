import { test, expect } from "@playwright/test";
import { log } from "../helper/logger";
import constants from "../../data/constants.json";
import { apiResponse } from "../helper/handleFiles_helper";

test.describe("Test API demo", () => {
  test("User API request", async ({ request }, testInfo) => {
    const envConfig = testInfo.project.use as any;
    const response = await request.get(
      `${envConfig.reqResApiURL}${constants.REQ_REQ_API_ENDPOINT.api_get!}`,
      {
        headers: {
          "x-api-key": process.env.REQ_REQ_API_KEY!,
        },
      },
    );

    expect(response.status()).toBe(200);

    const resJson = await response.json();
    //await log("info", `${JSON.stringify(resJson)}`);
    const respData = JSON.stringify(resJson, undefined, 2);

    const folderPath = `${process.cwd}/data/apiResponse`;
    const fileName = `${folderPath}/userData.json`;
    await apiResponse(folderPath, fileName, respData);

    // Validate scheam of he response(validate type of the data and mandetory field)
  });
});
