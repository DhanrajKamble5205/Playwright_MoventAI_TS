import { type Page, expect } from "@playwright/test";
import { log } from "../helper/logger";
import BasePage from "./basePage";
import { handleNewPage } from "../helper/util";

export default class PlaygroundOpps extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // Emelements

  get playgroundTab() {
    return this.page.getByTestId('nav-link-playground').first();
  }
  get playgroundElem() {
    return this.page.getByRole("heading", { name: "Flaky Mode Elements" });
  }
  get redioBtnPlaywright() {
    return this.page.getByTestId('radio-playwright');
  }
  get checkboxChromium() {
    return this.page.getByTestId('checkbox-chromium');
  }
  get checkboxSafari() {
    return this.page.getByTestId('checkbox-mobile-safari');
  }
  get multiOption() {
    return this.page.getByTestId("select-multiselect");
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
  get triggerConfirm() {
    return this.page.getByTestId("btn-trigger-confirm");
  }
  get acceptDialogBox() {
    return this.page.once("dialog", async (dialog) => {
      await dialog.accept();
    });
  }
  get iFramNameInput() {
    return this.page
      .locator('[data-testid="iframe-embedded-form"]')
      .contentFrame()
      .getByTestId("iframe-input-name");
  }
  get iFramNameMessage() {
    return this.page
      .locator('[data-testid="iframe-embedded-form"]')
      .contentFrame()
      .getByTestId("iframe-input-message");
  }
  get iFramNameSubmitBtn() {
    return this.page
      .locator('[data-testid="iframe-embedded-form"]')
      .contentFrame()
      .getByTestId("iframe-btn-submit");
  }
  get openNewTab() {
    return this.page.getByTestId("link-new-tab");
  }
  get shadoDom() {
    return this.page.getByTestId("rating-widget").getByTestId("rating-star-3");
  }
  get isShodoDomeSelecte() {
    return this.page.getByTestId("rating-widget-value");
  } //).toHaveText('Current rating: 3')
  get dragFrom() {
    return this.page.getByTestId("dnd-item-fill-form");
  }
  get dragTo() {
    return this.page.getByTestId("dnd-item-navigate").getByText("Navigate to page");
  }
  get fileUpload() {
    return this.page.getByTestId("input-file-upload");
  }

  /** Perform Action */
  async playgroundActions(url: string, iframeName: string, iframeMsg: string) {
   
    await this.navigateTo(url)
    await this.playgroundTab.click();
    
    await this.click(this.redioBtnPlaywright);
    await this.checkboxChromium.check();
    await this.checkboxSafari.check();
    await expect(this.checkboxChromium).toBeChecked();
    await expect(this.checkboxSafari).toBeChecked();
    await log("info", "Redio button and Checkbox clicked successfully !");

    // Multi Options selection
    await this.multiOption.selectOption(["Unit", "Integration", "Performance", "Accessibility"]);
    await this.autoSuggetionOption.pressSequentially("Regress");
    await this.click(this.suggestionOpt);
    await log("info", "Multi Option suggesion option selected !");

    // handle Alert JS message
    this.acceptDialogBox;
    await this.triggerAlert.click();
    this.acceptDialogBox;
    await this.triggerConfirm.click();
    await log("info", "Handle dialogBox successfully !");

    // Iframe
    await this.typeinto(this.iFramNameInput, iframeName);
    await this.typeinto(this.iFramNameMessage, iframeMsg);
    await this.click(this.iFramNameSubmitBtn);
    await log("info", "iFram handle successfully");

    // ShadoDom
    await this.click(this.shadoDom);
    
    // Upload file
    await this.fileUpload.setInputFiles(`${process.cwd()}/data/testInfo.json`);
    await log("info", "ShadoDom and file Upload!");
  }
  
  // Click on hypre link it will open new tab
  async openNewWindow(page: Page) {
   await handleNewPage(this.page, this.openNewTab);  //
    await log("info", "Open new tab successfully.");
  }
}
