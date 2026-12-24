import { type FullConfig } from "@playwright/test";
import { exec } from "child_process";
import { log } from "../helper/logger";

export default async function globalTeardown(config: FullConfig) {
  // After execute the test open - Allure Report
  console.log("[INFO]: teardown - Allure Report opened...");
  if (process.env.RUNNER?.toUpperCase() === "LOCAL") {
    exec("allure serve", (error, stdout, stderr) => {
      if (error) {
        log('error',`Starting allure server: ${error.message}`);
      }
    });
  }
}

export async function generateAllureReport() {
  // After execute the test open - Allure Report
  console.log("[INFO]: teardown - Allure Report opened...");
  if (process.env.RUNNER?.toUpperCase() === "LOCAL") {
    exec("allure serve", (error, stdout, stderr) => {
      if (error) {
        log('error',`Starting allure server: ${error.message}`);
      }
    });
  }
}
