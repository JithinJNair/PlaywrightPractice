import { expect, test } from "@playwright/test"
import LoginPage from "../pages/loginPage"
import data from "../testdata/data.json"

test("login+pom", async ({ page }) => {
    let lp = new LoginPage(page);
    await page.goto("https://www.saucedemo.com/")
    await lp.username.fill("standard_user")
    await lp.password.fill("secret_sauce")
    await lp.loginbutton.click()
})

test("login+pom+ddt", async ({ page }) => {
    let lp = new LoginPage(page);
    await page.goto(data.url)
    await lp.username.fill(data.username)
    await lp.password.fill(data.password)
    await lp.loginbutton.click()
})

test("login+pommethod+ddt", async ({ page }) => {
    let lp = new LoginPage(page);
    await lp.loginmethod(data.url, data.username, data.password)
})