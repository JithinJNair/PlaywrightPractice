# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: hooks3.spec.ts >> swaglabfullend-to-end
- Location: tests\hooks3.spec.ts:4:5

# Error details

```
TypeError: swag.loginmethod is not a function
```

# Test source

```ts
  1  | import { test } from "@playwright/test"
  2  | import hooks3Page from "../pages/hooks3Page"
  3  | 
  4  | test("swaglabfullend-to-end", async ({ page }) => {
  5  | 
  6  |     let swag = new hooks3Page(page)
  7  | 
  8  |     // Login
> 9  |     await swag.loginmethod(
     |                ^ TypeError: swag.loginmethod is not a function
  10 |         "https://www.saucedemo.com/",
  11 |         "standard_user",
  12 |         "secret_sauce"
  13 |     )
  14 | 
  15 |     // Verify homepage
  16 |     await swag.verifyHomepage()
  17 | 
  18 |     // Add any one product to cart
  19 |     await swag.addProductToCart()
  20 | 
  21 |     // Click on cart icon
  22 |     await swag.clickCart()
  23 | 
  24 |     // Click on checkout
  25 |     await swag.clickCheckout()
  26 | 
  27 |     // Enter customer details
  28 |     await swag.enterCustomerDetails("abc", "xyz", "686103")
  29 | 
  30 |     // Click continue
  31 |     await swag.clickContinue()
  32 | 
  33 |     // Click finish
  34 |     await swag.clickFinish()
  35 | 
  36 |     // Verify order confirmation message
  37 |     await swag.verifyOrderMessage()
  38 | 
  39 | })
```