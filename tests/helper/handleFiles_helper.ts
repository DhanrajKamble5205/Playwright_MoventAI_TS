import fs, { existsSync, mkdirSync, writeFileSync } from "fs";
import { parse } from "csv-parse/sync";
import path from "path";
import { log } from "./logger";

/**
 * Read csv file
 * @param filePath \
 * @returns
 */
export function readCSV(filePath: string): any[] {
  const csvDataStr = fs.readFileSync(filePath, { encoding: "utf-8" });
  const csvDataArr = parse(csvDataStr, {
    // setting up the rule to access the data
    columns: true,
    skip_empty_lines: true,
    trim: true,
  });
  return csvDataArr;
}

/**
 * Write data into file
 * @param folderPath
 * @param fileName
 * @param data
 */
export async function writeDataFile(folderPath: string, fileName: string, data: string) {
  // Ensure the folder exists
  if (!fs.existsSync(folderPath)) log("error", `Folder not exist: ${folderPath}`);

  // Create file and write the file inside the folder
  fs.writeFileSync(fileName, data, "utf8");
  log("info", `File created successfully: ${fileName}`);
}

/**
 * Read data from file
 * @param fileName 
 */
export async function readDataFile(fileName: string) {
  // Ensure the file exists
  if (!fs.existsSync(fileName)) log("error", `Folder not exist: ${fileName}`);

  // Read file from the location
  fs.readFileSync(fileName);
  log("info", `File created successfully: ${fileName}`);
}