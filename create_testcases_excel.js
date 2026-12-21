const ExcelJS = require("exceljs");

const testCases = [
  ["TC-001", "Home / Navigation", "Smoke testing", "Open the application and navigate through Home, Shop, Playground, Cart, Orders, Login, and Register links.", "Application URL and each navigation link", "Every link opens the correct page without errors or broken navigation."],
  ["TC-002", "Registration", "Positive / End-to-End", "Register with a unique valid full name, email, and password.", "Full name: Test User; Email: unique valid email; Password: valid password", "Account is created successfully and the user receives an appropriate success or login redirect."],
  ["TC-003", "Registration", "Equivalence partitioning / Negative", "Submit with an invalid email format.", "Email: user@ or user..test@example.com", "An email-format validation message is displayed and account creation is blocked."],
  ["TC-004", "Registration", "Boundary value analysis", "Test password lengths immediately below, at, and above the minimum limit.", "Passwords: 7, 8, and 9 characters", "Passwords below the minimum are rejected; valid boundary values are accepted."],
  ["TC-005", "Registration", "Error guessing / Negative", "Submit the registration form with all fields empty.", "Full name: empty; Email: empty; Password: empty", "Required-field validation appears for name, email, and password; submission does not proceed."],
  ["TC-006", "Registration", "Negative / Duplicate-data testing", "Register twice using the same email address.", "Same valid email used for two registration attempts", "The second attempt is rejected with a duplicate-account or email-already-used message."],
  ["TC-007", "Login", "Positive / End-to-End", "Log in using credentials of a registered account.", "Valid registered email and password", "Login succeeds, the session is established, and authenticated navigation/options appear."],
  ["TC-008", "Login", "Negative testing", "Enter a valid email with an incorrect password.", "Valid email; incorrect password", "Login fails and a clear authentication error is shown."],
  ["TC-009", "Login", "Equivalence partitioning", "Enter an unregistered email with any password.", "Unregistered email; any password", "The application rejects the login without exposing whether the email exists or not."],
  ["TC-010", "Login", "Negative / Required-field testing", "Submit the login form with empty email and password fields.", "Email: empty; Password: empty", "Required-field validation is shown and no authentication request succeeds."],
  ["TC-011", "Session", "State-transition testing", "Log in, refresh the page, and reopen the application in the same browser session.", "Authenticated browser session", "Authentication state remains consistent until logout or session expiry."],
  ["TC-012", "Logout", "State-transition testing", "Log in, log out, and then visit protected pages such as Cart or Orders.", "Authenticated session followed by logout", "The user is logged out and protected functionality requires login again."],
  ["TC-013", "Shop", "Smoke / Async testing", "Open the Shop page and wait for products to load.", "Shop URL; normal network conditions", "The loading indicator disappears and products are displayed, or a clear error/retry state appears."],
  ["TC-014", "Shop Search", "Equivalence partitioning", "Search using a complete product name, partial name, lowercase text, and uppercase text.", "Complete name; partial name; lowercase; uppercase", "Matching products are returned consistently regardless of case."],
  ["TC-015", "Shop Search", "Negative / Error guessing", "Search for a string containing no matches.", "Search text: zzzz-no-product", "A clear no-products-found state is displayed without application errors."],
  ["TC-016", "Shop Category", "Decision-table testing", "Select each category individually.", "T-Shirts; Electronics; Accessories; Home & Kitchen; Sportswear", "Each category displays only products belonging to that category."],
  ["TC-017", "Shop Sorting", "Combinatorial testing", "Apply each available sorting option.", "Price: Low to High; Price: High to Low; Name: A-Z", "Products are ordered correctly according to the selected sorting rule."],
  ["TC-018", "Shop Filters", "Combinatorial testing", "Combine search text, category selection, and sorting.", "Search text + category + sort option", "The result set satisfies all three conditions simultaneously."],
  ["TC-019", "Cart", "Positive / End-to-End", "Add a product from the Shop page to the cart.", "One available product", "The product appears in the cart with the correct name, price, quantity, and subtotal."],
  ["TC-020", "Cart", "Boundary value analysis", "Increase a product quantity from 1 to 2 and then to a large value.", "Quantity: 1, 2, and a large valid value", "Quantity and total price update correctly without integer or rounding errors."],
  ["TC-021", "Cart", "State-transition testing", "Reduce quantity to 1, then decrease it again.", "Quantity: 1 followed by decrease action", "The quantity does not become negative; the application disables decrease or removes the item according to its rule."],
  ["TC-022", "Cart", "Positive / Negative testing", "Remove a product and then remove the final item from the cart.", "Cart with one or more products", "Removed products disappear and the cart displays an appropriate empty-cart state."],
  ["TC-023", "Checkout / Orders", "End-to-End testing", "Add a product, proceed through checkout, and submit a valid order.", "Valid cart and valid checkout details", "The order is created with the correct item, quantity, total, and status; it appears in Order History."],
  ["TC-024", "Orders", "State-transition / Data testing", "View orders for a new account, then view orders after completing an order.", "New account; account with one completed order", "A new account shows an empty state; a completed order appears in history with correct details."],
  ["TC-025", "Playground", "Exploratory / Component testing", "Exercise all playground components and verify valid and invalid interactions.", "Radio, checkbox, multi-select, typeahead, dialogs, iframe form, Shadow DOM rating, drag-and-drop, file upload, sortable table, delayed content, and flaky elements", "Each component updates its state correctly, handles valid and invalid interactions, and does not cause errors or inconsistent UI behavior."],
];

async function createWorkbook() {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = "Copilot";
  workbook.created = new Date();
  workbook.subject = "moventAI Practice App test cases";
  workbook.title = "moventAI Practice App - 25 Test Cases";

  const summary = workbook.addWorksheet("Summary");
  summary.columns = [{ width: 28 }, { width: 70 }];
  summary.addRows([
    ["moventAI Practice App - Test Case Summary", ""],
    ["Application URL", "https://moventai-sdet-practice-app.vercel.app/"],
    ["Total Test Cases", testCases.length],
    ["Created On", new Date().toISOString().slice(0, 10)],
    ["Coverage", "Home, registration, login, session, logout, shop, cart, checkout, orders, and playground components"],
  ]);
  summary.mergeCells("A1:B1");
  summary.getCell("A1").font = { bold: true, color: { argb: "FFFFFFFF" }, size: 16 };
  summary.getCell("A1").fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF1F4E78" } };
  summary.getCell("A1").alignment = { horizontal: "center", vertical: "middle" };
  summary.getRow(1).height = 30;
  summary.getCell("A2").font = { bold: true };
  summary.getCell("A3").font = { bold: true };
  summary.getCell("A4").font = { bold: true };
  summary.getCell("A5").font = { bold: true };
  summary.getCell("A6").font = { bold: true };
  summary.getCell("A2").fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFD9EAF7" } };
  summary.getCell("A3").fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFD9EAF7" } };
  summary.getCell("A4").fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFD9EAF7" } };
  summary.getCell("A5").fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFD9EAF7" } };
  summary.getCell("A6").fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFD9EAF7" } };
  summary.getCell("B2").hyperlink = "https://moventai-sdet-practice-app.vercel.app/";
  summary.getCell("B2").style = { font: { color: { argb: "FF0563C1" }, underline: true } };

  const sheet = workbook.addWorksheet("Test Cases");
  sheet.columns = [
    { header: "Test Case ID", key: "id", width: 14 },
    { header: "Area", key: "area", width: 22 },
    { header: "Testing Technique", key: "technique", width: 34 },
    { header: "Test Scenario", key: "scenario", width: 48 },
    { header: "Test Data", key: "data", width: 42 },
    { header: "Expected Result", key: "expected", width: 55 },
  ];

  testCases.forEach((row) => {
    sheet.addRow({
      id: row[0],
      area: row[1],
      technique: row[2],
      scenario: row[3],
      data: row[4],
      expected: row[5],
    });
  });

  sheet.getRow(1).height = 26;
  sheet.getRow(1).font = { bold: true, color: { argb: "FFFFFFFF" } };
  sheet.getRow(1).fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF1F4E78" } };
  sheet.getRow(1).alignment = { horizontal: "center", vertical: "middle" };
  sheet.views = [{ state: "frozen", ySplit: 1 }];
  sheet.autoFilter = { from: "A1", to: "F26" };
  sheet.pageSetup.orientation = "landscape";
  sheet.pageSetup.fitToPage = true;
  sheet.pageSetup.fitToWidth = 1;

  sheet.eachRow((row, rowNumber) => {
    row.height = 58;
    row.alignment = { vertical: "top", wrapText: true };
    if (rowNumber > 1) {
      row.getCell(1).alignment = { horizontal: "center", vertical: "top" };
      row.getCell(1).font = { bold: true, color: { argb: "FF1F4E78" } };
      if (rowNumber % 2 === 0) {
        row.eachCell((cell) => {
          cell.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFF3F6FA" } };
        });
      }
    }
  });

  sheet.getColumn(1).width = 14;
  sheet.getColumn(2).width = 22;
  sheet.getColumn(3).width = 34;
  sheet.getColumn(4).width = 48;
  sheet.getColumn(5).width = 42;
  sheet.getColumn(6).width = 55;

  await workbook.xlsx.writeFile("data/moventai_25_test_cases.xlsx");
}

createWorkbook().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
