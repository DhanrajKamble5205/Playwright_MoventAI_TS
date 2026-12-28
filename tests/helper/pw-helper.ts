import { test, type Page, type Locator } from "@playwright/test";

/**
 * Take screenshot of full page
 * @param page
 * @param screenshotName
 */
export async function takeFullPageScreenshot(page: Page, screenshotName: string) {
  const screenshot = await page.screenshot({ fullPage: true, timeout: 30_000 });

  //attach it to the report
  await test.info().attach(screenshotName, {
    body: screenshot,
    contentType: "image/png",
  });
}

/**
 * Take Screenshot of Elemet locator base.
 * @param element
 * @param screenshotName
 */
export async function takeElementScreenshot(element: Locator, screenshotName: string) {
  const screenshot = await element.screenshot();

  /** attach it to the report */
  await test.info().attach(screenshotName, {
    body: screenshot,
    contentType: "image/png",
  });
}

/**  Handle newPage tab */
export async function handleNewPage(page: Page, element: Locator) {
  const [newPage] = await Promise.all([
    page.context().waitForEvent("page"), 
    element.click()
  ]);

  await newPage.waitForLoadState();
  return newPage;
}
