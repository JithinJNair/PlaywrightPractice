import { test } from "@playwright/test"
import hooks3Page from "../pages/hooks3Page"
import dotenv from "dotenv"
dotenv.config({override:true})


test("swaglabfullend-to-end", async ({ page }) => {

    let swag = new hooks3Page(page)

    // Login
    await swag.loginmethod(
        process.env.URL!,
        process.env.USERNAME!,
        process.env.PASSWORD!
    )

   // Verify homepage
    await swag.verifyHomepage()

//     // Add any one product to cart
//     await swag.addProductToCart()

//     // Click on cart icon
//     await swag.clickCart()

//     // Click on checkout
//     await swag.clickCheckout()

//     // Enter customer details
//     await swag.enterCustomerDetails("abc", "xyz", "686103")

//     // Click continue
//     await swag.clickContinue()

//     // Click finish
//     await swag.clickFinish()

//     // Verify order confirmation message
//     await swag.verifyOrderMessage() 

})