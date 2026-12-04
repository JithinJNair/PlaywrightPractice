import { expect, test } from "@playwright/test"

test.use({
  headless: false,
  launchOptions: {
    slowMo: 1000,
  },
});

test("swaglabfullend-to-end", async ({page}) => {
    //verify the homepage
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    //add any 1 product to cart
    let addToCartLoc = page.getByRole("button",{name: "Add to cart"}).first();
    await addToCartLoc.click();
    //click on cart icon
    let cartLoc = page.locator("//a[@class='shopping_cart_link' and @role='button']");
    await cartLoc.click();
    await expect(page).toHaveURL("https://www.saucedemo.com/cart.html");
    //click on checkout
    let checkoutLoc = page.getByRole("button",{name: "Checkout"});
    await checkoutLoc.click();
    await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html");
    await page.locator("#first-name").fill("abc");
    await page.locator("#last-name").fill("xyz");
    await page.locator("#postal-code").fill("686103");
    await page.locator("#continue").click();
    await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html");
    //click on finish
    await page.locator("#finish").click();
    await expect(page).toHaveURL("https://www.saucedemo.com/checkout-complete.html");
    //verify the message "Thank you for your order!"
    await expect(page.locator("//h2[@data-test='complete-header']")).toContainText("Thank you for your order!");
})

test("test2",async ({page}) => {
     //verify the homepage
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    //add the lowest product to cart
    await page.locator(".product_sort_container").selectOption({ value: "lohi" });
    let addToCartLoc = page.getByRole("button",{name: "Add to cart"}).first();
    await addToCartLoc.click();
})


test.beforeEach(async ({page})=>{
    page.goto("https://www.saucedemo.com/");
    await expect(page).toHaveURL("https://www.saucedemo.com/");

    let userNameLoc = page.getByRole("textbox",{name: "Username"});
    await expect(userNameLoc).toBeVisible();
    await userNameLoc.fill("standard_user");

    let passwordLoc = page.getByRole("textbox",{name: "Password"});
    await expect(passwordLoc).toBeVisible();
    await passwordLoc.fill("secret_sauce");

    let loginButtonLoc = page.getByRole("button",{name: "Login"});
    await expect(loginButtonLoc).toBeVisible();
    await loginButtonLoc.click();

} )

test.afterEach(async ({page})=>{
    let menuLoc = page.getByRole("button",{name: "Open Menu"});
    await expect(menuLoc).toBeVisible();
    await menuLoc.click();

    let logoutLoc = page.getByRole("button",{name: "Logout"});
    await expect(menuLoc).toBeVisible();
    await logoutLoc.click();
    await expect(page).toHaveURL("https://www.saucedemo.com/");
})