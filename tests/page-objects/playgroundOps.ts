import { type Page, expect } from "@playwright/test";
import { log } from "../helper/logger";
import BasePage from "./basePage";
import { handleNewPage } from "../helper/pw-helper";
import { takeFullPageScreenshot } from "../helper/pw-helper";

export default class PlaygroundOpps extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // Emelements

  get playgroundTab() {
    return this.page.getByTestId("nav-link-playground").first();
  }
  get isComponetPlayground() {
    return this.page.getByRole("heading", { name: "Component Playground" });
  }
  get playgroundElem() {
    return this.page.getByRole("heading", { name: "Flaky Mode Elements" });
  }
  get redioBtnPlaywright() {
    return this.page.getByTestId("radio-playwright");
  }
  get checkboxChromium() {
    return this.page.getByTestId("checkbox-chromium");
  }
  get checkboxSafari() {
    return this.page.getByTestId("checkbox-mobile-safari");
  }
  get multiOption() {
    return this.page.getByTestId("select-multiselect");
  }
  get isSelected() {
    return this.page.getByTestId("multiselect-selected-values");
  }
  get autoSuggetionOption() {
    return this.page.getByTestId("input-autosuggest");
  }
  get suggestionOpt() {
    return this.page.getByText("Regression");
  } //click()
  get triggerAlert() {
    return this.page.getByTestId("btn-trigger-alert");
  }
  get isTriggerAlert() {
    return this.page.getByTestId("alert-result");
  }
  get triggerConfirm() {
    return this.page.getByTestId("btn-trigger-confirm");
  }
  get isTriggerConfirm() {
    return this.page.getByTestId("confirm-result");
  }
  get acceptOnceDialogBox() {
    return this.page.once("dialog", async (dialog) => {
      await dialog.accept();
    });
  }
  get iFrameNameInput() {
    return this.page
      .locator('[data-testid="iframe-embedded-form"]')
      .contentFrame()
      .getByTestId("iframe-input-name");
  }
  get iFrameNameMessage() {
    return this.page
      .locator('[data-testid="iframe-embedded-form"]')
      .contentFrame()
      .getByTestId("iframe-input-message");
  }
  get iFrameNameSubmitBtn() {
    return this.page
      .locator('[data-testid="iframe-embedded-form"]')
      .contentFrame()
      .getByTestId("iframe-btn-submit");
  }
  get isIframeSubmited() {
    return this.page
      .locator('[data-testid="iframe-embedded-form"]')
      .contentFrame()
      .getByTestId("iframe-submitted-message");
  }
  get openNewTab() {
    return this.page.getByTestId("link-new-tab");
  }
  get shadoDom() {
    return this.page.getByTestId("rating-widget").getByTestId("rating-star-3");
  }
  get isShodoDomeSelecte() {
    return this.page.getByTestId("rating-widget-value");
  }
  get dragFrom() {
    return this.page.getByTestId("dnd-item-fill-form");
  }
  get dragTo() {
    return this.page.getByTestId("dnd-item-navigate").getByText("Navigate to page");
  }
  get fileUpload() {
    return this.page.getByTestId("input-file-upload");
  }
  get isFileUploaded() {
    return this.page.getByTestId("file-upload-item");
  }

  /** Perform Action */
  async playgroundActions(url: string, iframeName: string, iframeMsg: string) {
    await this.navigateTo(url);
    await this.playgroundTab.click();
    expect(this.isComponetPlayground).toHaveText("Component Playground");

    await this.click(this.redioBtnPlaywright);
    await expect(this.redioBtnPlaywright).toBeChecked();

    await this.checkboxChromium.check();
    await expect(this.checkboxChromium).toBeChecked();

    await this.checkboxSafari.check();
    await expect(this.checkboxSafari).toBeChecked();
    await log("info", "Redio button and Checkbox clicked successfully !");

    // Multi Options selection
    await this.multiOption.selectOption(["Unit", "Integration", "Performance", "Accessibility"]);
    await expect(this.isSelected).toContainText("Unit, Integration, Performance, Accessibility");

    await this.autoSuggetionOption.pressSequentially("Regress");
    await this.click(this.suggestionOpt);
    await expect(this.autoSuggetionOption).toHaveValue("Regression");
    await log("info", "Multi Option suggesion option selected !");

    const dialog = this.page.getByRole("dialog");
    // handle Alert JS message
    this.acceptOnceDialogBox;
    await this.triggerAlert.click();
    await expect(this.isTriggerAlert).toContainText("Alert was dismissed.");

    this.acceptOnceDialogBox;
    await this.triggerConfirm.click();
    await expect(this.isTriggerConfirm).toContainText("You clicked OK.");
    await log("info", "Handle dialogBox assert successfully !");

    // Iframe
    await this.typeinto(this.iFrameNameInput, iframeName);
    await this.typeinto(this.iFrameNameMessage, iframeMsg);
    await this.click(this.iFrameNameSubmitBtn);
    expect(this.isIframeSubmited).toContainText("Submitted!");
    await log("info", "iFrame handle assert successfully");

    // ShadoDom
    await this.click(this.shadoDom);
    expect(this.isShodoDomeSelecte).toContainText("Current rating: 3");
    
    // Upload file
    await this.fileUpload.setInputFiles(`${process.cwd()}/data/testInfo.json`);
    await expect(this.isFileUploaded).toContainText("testInfo.json");

    await takeFullPageScreenshot(this.page, "Playground Actions");
    await log("info", "ShadoDom and file Upload!");
  }

  // Click on hypre link it will open new tab
  async openNewWindow(page: Page, newPageURL: string) {
    const newPage = await handleNewPage(this.page, this.openNewTab);
    // add Assertion
    await expect(newPage).toHaveURL(newPageURL);
    await log("info", "Open new tab successfully.");
  }
}
