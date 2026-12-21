import { test, expect } from "@playwright/test";
import BookAppointment from "../page-objects/bookAppoint";
import fileHelper from "../helper/handleFiles_helper";
import path from "path";

const csvFilePath = path.resolve(process.cwd(), "data/makeAppoint.csv");
const makeAppTestdata = fileHelper(csvFilePath);

for (const appdata of makeAppTestdata) {
  test(`${appdata.testID} Verify user can book appointment`, async ({ page },testInfo) => {
    const bookingApp = new BookAppointment(page, appdata);
    const envConfig = testInfo.project.use as any;

    await bookingApp.loginToBookappoint(
      envConfig.appURL,
      process.env.APPO_USERNAME!,
      process.env.APPO_PASSWORD!
    );
    await bookingApp.bookAppointment();

    await expect(page.locator("h2")).toContainText("Appointment Confirmation");
  });
}
