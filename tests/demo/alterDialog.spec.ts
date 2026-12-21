import { test, expect } from "@playwright/test";
import takeFullPageScreenshot from "../helper/pw-helper";

test("Demo Alert Dialog box", async ({ page }) => {
  await page.goto("https://moventai-sdet-practice-app.vercel.app/");
  await page.getByTestId("nav-link-playground").click();
  await expect(page.getByRole("heading", { name: "Component Playground" })).toBeVisible();

  // Manual screenshot attach to the test report( screenshot will take for line 6)
  // pw-helper.takeFullPageScreenshot(page, "Loginpage");
  takeFullPageScreenshot(page, "LoginPage");
  
  // Dialog Box handler
  //   page.once('dialog', async dialog => {
  //   await dialog.dismiss();
  // });

  //await expect.soft(page.getByTestId("btn-trigge-alert")).toHaveText('Wr');
  await page.getByTestId("btn-trigger-alert").click(); // click on 'ok'
  await page.getByTestId("btn-trigger-confirm").click(); // click Trigger Confirm
  await page.getByTestId("btn-trigger-alert").click(); // click on 'ok
});
