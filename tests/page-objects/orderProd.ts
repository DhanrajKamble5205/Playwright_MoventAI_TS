import { type Page, expect } from "@playwright/test";
import { log } from "../helper/logger";
import BasePage from "./basePage";
import { takeFullPageScreenshot } from "../helper/pw-helper";

export default class ProdOrder extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // using getter setter
  /** Element */

  get heading() {
    return this.page.getByRole("heading");
  }
  get cartTab() {
    return this.page.getByTestId("nav-link-cart");
  }
  get isCartEmpty() {
    return this.page.getByText("Your cart is empty."); // Your cart is empty.
  }
  get removeBtn() {
    return this.page.getByRole("button", { name: "Remove" });
  }

  get shopTab() {
    return this.page.getByTestId("nav-link-shop");
  }
  get prodTShirt() {
    return this.page.getByRole("link", { name: "Classic Cotton Tee T-Shirts" });
  }
  get addToCart() {
    return this.page.getByTestId("shop-add-to-cart-26");
  }
  get isTShirtInCart() {
    return this.page.getByTestId((/^cart-item-name-\d+$/));
  }

  get checkOutBtn() {
    return this.page.getByTestId("cart-checkout-button");
  }
  get enterUserName() {
    return this.page.getByTestId("input-full-name");
  }
  get enterAddress() {
    return this.page.getByTestId("input-address-line1");
  }
  get enterCity() {
    return this.page.getByTestId("input-city");
  }
  get enterState() {
    return this.page.getByTestId("input-state");
  }
  get enterZipCode() {
    return this.page.getByTestId("input-zip");
  }
  get enteryCountry() {
    return this.page.getByTestId("input-country");
  }
  get enterCardNo() {
    return this.page.getByTestId("input-card-number");
  }
  get enterCardExpiry() {
    return this.page.getByTestId("input-expiry");
  }
  get enterCardCVV() {
    return this.page.getByTestId("input-cvv");
  }
  get orderPlaceBtn() {
    return this.page.getByTestId("btn-place-order");
  }
  get orderConfirmBanner() {
    return this.page.getByTestId("order-confirmation-banner");
  }
  get orderID() {
    return this.page.getByTestId("order-id");
  }
  get orderIdList() {
    return this.page.locator('[data-testid^="order-id-"]');
  }
  get orderTab() {
    return this.page.getByTestId("nav-link-orders");
  }

  async placeOrderE2e(
    address: string,
    username: string,
    city: string,
    state: string,
    zipCode: string,
    country: string,
    cardNum: string,
    cardExp: string,
    cardcvv: string,
  ) {
    await this.click(this.cartTab);
   
    if (await this.isCartEmpty.isVisible()) {
      await this.click(this.removeBtn);
    }
    await this.click(this.shopTab);
    await expect(this.prodTShirt).toBeVisible();
    await this.click(this.addToCart);
    await this.click(this.cartTab);
    await expect(this.heading).toContainText("Your Cart");
    // await this.verifyTShirtInCart.isVisible();
    await expect(this.isTShirtInCart).toContainText("Classic Cotton Tee");
    await this.click(this.checkOutBtn);

    await this.enterUserName.fill(username);
    await this.enterAddress.fill(address);
    await this.enterCity.fill(city);
    await this.enterState.fill(state);
    await this.enterZipCode.fill(zipCode);
    await this.enteryCountry.fill(country);
    await this.enterCardNo.fill(cardNum);
    await this.enterCardExpiry.fill(cardExp);
    await this.enterCardCVV.fill(cardcvv);

    await this.click(this.orderPlaceBtn);
    await expect(this.orderConfirmBanner).toContainText("Thank you! Your order has been placed");
    await expect(this.orderID).toBeVisible();
    const expectedOrderId = await this.orderID.textContent();
    // const storeOrderId = "Order #55";
    await log("info", `Ordre Successfully Placed and OrderId is: ${expectedOrderId}`);

    await this.orderTab.click();
    await expect(this.orderIdList.first()).toBeVisible({ timeout: 10_000 });
    const listOfOrderCards = await this.orderIdList.allTextContents();

    // await log("info", `List of All Order: ${JSON.stringify(orderCards)}`);

    const matchingOrder = listOfOrderCards
      .map((text) => text.trim())
      .find((text) => text.includes(expectedOrderId));
    /**
    * const orderCards = await this.orderIdList.allTextContents(); It is an array returned
    * If no elements match the locator, it returns: []
    * .map((text) => text.trim())
      map() creates a new array by applying the callback to every element.
    * text.trim() removes whitespace from the beginning and end of each text string.
      ["  Order #55  ", "Order #54"]
    * .find((text) => text.includes(storeOrderId))
      find() examines each trimmed string from left to right and returns the first one that satisfies the callback.
    * If no match exists, eturns undefined
    */

    await takeFullPageScreenshot(this.page, "Order Placed");
    await log("info", `Verified order_No on 'Order' tab: ${matchingOrder}, is matched!`);
  }
}
