// Import Playwright's `test` function to define and run a test.
import { test } from "@playwright/test";

// Import Node.js file system functions for creating folders and writing files.
import fs from "node:fs";

// Import path utilities to build file paths safely across operating systems.
import path from "node:path";

// Define a Playwright test. No `page` fixture is needed because this test only writes a file.
test("create file using fs module", async () => {
  // Create the data that will be saved in the JSON file.
  const userinfo = {
    testid: "123",
    message: "test create file",
  };

  // Build the path to the file from the project's current working directory.
  // `path.join` handles the correct path separators for Windows, macOS, and Linux.
  const filepath = path.join(
    process.cwd(), // The directory where the test command was started.
    "data", // The first folder inside that directory.
    "apiResponse", // The subfolder where the JSON file will be stored.
    "test.json", // The file to create or overwrite.
  );

  // Create the parent folder(s) if they do not exist.
  // `recursive: true` also allows this to work when more than one folder is missing.
  fs.mkdirSync(path.dirname(filepath), { recursive: true });

  // Convert the JavaScript object to formatted JSON and write it as UTF-8 text.
  // `writeFileSync` creates the file if missing, or overwrites it if it already exists.
  fs.writeFileSync(filepath, JSON.stringify(userinfo, null, 2), "utf8");
});