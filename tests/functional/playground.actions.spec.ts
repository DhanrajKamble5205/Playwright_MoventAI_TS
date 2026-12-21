import { test } from "@playwright/test";
import PlaygroundOpps from "../page-objects/playgroundOps";
import { log } from "../helper/logger";
import constants from "../../data/constants.json";

test.describe("Playground actions", () => {
  test("verify use can perform playground actions", async ({ page }, testInfo) => {
    const envConfig = testInfo.project.use as any;
    const playActions = new PlaygroundOpps(page);
    

    await playActions.playgroundActions(
      envConfig.baseURL,
      constants.USER_DETAILS.userName,
      constants.USER_DETAILS.message,
    );
     
    await playActions.openNewWindow(page);
  });
});
