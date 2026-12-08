import { Page, Locator, expect } from "@playwright/test"

class hooks3Page {
    page: Page;
    username: Locator;
    password: Locator;
    loginbutton: Locator;
    // addToCartLoc: Locator;
    // cartLoc: Locator;
    // checkoutLoc: Locator;
    // firstname: Locator;
    // lastname: Locator;
    // postalcode: Locator;
    // continueLoc: Locator;
    // finishLoc: Locator;
    // completeMessage: Locator;
 

    constructor(page: Page) {
        this.page = page
        this.username = page.locator("#user-name")
        this.password = page.locator("#password")
        this.loginbutton = page.locator("#login-button")
        // this.addToCartLoc = page.getByRole("button", { name: "Add to cart" }).first()
        // this.cartLoc = page.locator("//a[@class='shopping_cart_link' and @role='button']")
        // this.checkoutLoc = page.getByRole("button", { name: "Checkout" })
        // this.firstname = page.locator("#first-name")
        // this.lastname = page.locator("#last-name")
        // this.postalcode = page.locator("#postal-code")
        // this.continueLoc = page.locator("#continue")
        // this.finishLoc = page.locator("#finish")
        // this.completeMessage = page.locator("//h2[@data-test='complete-header']")
    }


    async loginmethod(url: string, username: string, password: string) {
    await this.page.goto(url)
    await this.username.fill(username)
    await this.password.fill(password)
    await this.loginbutton.click()
    }



    async verifyHomepage() {
        await expect(this.page).toHaveURL("https://www.saucedemo.com/inventory.html")
    }

    // async addProductToCart() {
    //     await this.addToCartLoc.click()
    // }

    // async clickCart() {
    //     await this.cartLoc.click()
    //     await expect(this.page).toHaveURL("https://www.saucedemo.com/cart.html")
    // }

    // async clickCheckout() {
    //     await this.checkoutLoc.click()
    //     await expect(this.page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html")
    // }

    // async enterCustomerDetails(firstname: string, lastname: string, postalcode: string) {
    //     await this.firstname.fill(firstname)
    //     await this.lastname.fill(lastname)
    //     await this.postalcode.fill(postalcode)
    // }

    // async clickContinue() {
    //     await this.continueLoc.click()
    //     await expect(this.page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html")
    // }

    // async clickFinish() {
    //     await this.finishLoc.click()
    //     await expect(this.page).toHaveURL("https://www.saucedemo.com/checkout-complete.html")
    // }

    // async verifyOrderMessage() {
    //     await expect(this.completeMessage).toContainText("Thank you for your order!")
    // }
}

export default hooks3Page