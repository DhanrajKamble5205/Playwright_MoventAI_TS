import { test, expect } from "@playwright/test";
import { log } from "../helper/logger";
import constants from "../../data/constants.json";
import { writeDataFile } from "../helper/handleFiles_helper";
import Ajv from "ajv/dist/2020"; // ajv/dist/2020 uses AJV’s JSON Schema Draft 2020 support.
import UserSchema from "../../data/userData_Schema.json";

test.describe("Get request and validate schema", () => {
  test("Get the reponse and validate that response using Schema 'ajv'", async ({
    request,
  }, testInfo) => {
    const envConfig = testInfo.project.use as any;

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

    /****** Validate scheama of he response(validate: response’s structure and field types) */
    const ajv = new Ajv();
    //created instance of ajv imported.
    const validate = ajv.compile(UserSchema); // schema file
    //ajv is the validator engine. ajv.compile(UserSchema) checks and prepares the schema.
    const result = validate(resJson); // The test reads the response body as JSON.
    // result is a boolean:
    // - true: the response matches the schema.
    // - false: it does not match.
    expect(result, `Schema validation failed: ${JSON.stringify(validate.errors)}`).toBe(true); // in expect we check actual result and if get any When validation fails, AJV puts details in validate.errors, that convert in obj > string and print
    await log("info", "Schema validation completed...");

    // Write file to 'userData.json' file
    const resData = JSON.stringify(resJson, null, 2);
    const folderPath = `${process.cwd()}/data/apiResponse`;
    const fileName = `${folderPath}/userData.json`;
    //await writeDataFile(folderPath, fileName, resData);
  });
});
