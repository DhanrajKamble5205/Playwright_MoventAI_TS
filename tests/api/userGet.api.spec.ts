import { test, expect } from "@playwright/test";
import { log } from "../helper/logger";
import constants from "../../data/constants.json";
import { writeDataFile } from "../helper/handleFiles_helper";
import Ajv from "ajv/dist/2020";
import UserSchema from "../../data/userData_Schema.json";

test.describe("Test API demo", () => {
  test("User API request", async ({ request }, testInfo) => {
    const envConfig = testInfo.project.use as any;
    const ajv = new Ajv();

    const response = await request.get(
      `${envConfig.reqResApiURL}${constants.REQ_RES_API_ENDPOINT.api_get!}`,
      {
        headers: {
          "x-api-key": process.env.REQ_REQ_API_KEY!,
        },
      },
    );

    expect(response.status()).toBe(200);

    const resJson = await response.json();
    const resData = JSON.stringify(resJson, null, 2);

    // Validate scheama of he response(validate type of the data and mandetory field)
    const validate = ajv.compile(UserSchema);
    const reuslt = validate(resJson);
    await log("info", `${request}`);
    expect(reuslt, JSON.stringify(validate.errors)).toBe(true);
    await log("info", "Schema validation completed");

    // Write file to 'userData'
    const folderPath = `${process.cwd()}/data/apiResponse`;
    const fileName = `${folderPath}/userData.json`;
    await writeDataFile(folderPath, fileName, resData);
  });
});
