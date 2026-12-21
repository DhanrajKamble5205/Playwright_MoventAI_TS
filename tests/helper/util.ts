import { type Page, type Locator } from "@playwright/test";

// Handle newPage tab
export async function handleNewPage(page: Page, element:Locator) {
  const [newPage] = await Promise.all([
      page.context().waitForEvent("page"),
      element.click(),
    ]);

  await newPage.waitForLoadState();
}
/** Generate Random email address */
export async function ramdomEmail(email: string) {
  const suffix = Math.floor(100 + Math.random() * 9900);
  const randomEmail = `${email}${suffix}@gmail.com`;
  return randomEmail;
}
