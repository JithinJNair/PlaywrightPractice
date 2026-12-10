## Fixture
Readymade object provided by Playwright that handles setup and teardown.

### Page Fixture
1) Its built in Fixture that represents a Browser tab or fresh page.
2) A page represents a single browser tab.
3) Used to interact with web elements, navigate URLs, click buttons, enter text, and verify results.
4) Provided automatically by Playwright Test as a fixture.

Common methods: page.goto(), page.locator(), page.click(), page.fill(), page.screenshot().
   
### Browser Fixture
1) Its a built in Fixture that represents  the browser instance.(chromium,firefox,webkit)
2) Represents a browser instance, such as Chromium, Firefox, or WebKit.
3) A browser can contain multiple browser contexts.
4) Used when you need to create contexts or pages manually.

### context (browserContext)
- Represents an isolated browser session.
- Holds session-specific data such as cookies, local storage state, and permissions.
- Multiple contexts can run independently within the same browser instance.
- Useful for testing multiple users, such as an admin and a customer.

### browserName
- Identifies which browser engine is being used.
- Available through Playwright's testInfo.project.use.browserName or through the test configuration.
- Common values: chromium, firefox, and webkit.

```typescript
import {test} from "@playwright/test"

test("page fixture",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    await page.waitForTimeout(2000)
    await page.goto("https://www.instagram.com/")
    await page.waitForTimeout(2000)
})

test("browserfixture",async({browser})=>{//to create multiple browser sessions
    let context1 = await browser.newContext()
    let page1 = await context1.newPage()
    await page1.goto("https://demowebshop.tricentis.com/")

    let context2 = await browser.newContext()
    let page2 = await context2.newPage()
    await page2.goto("https://www.instagram.com/")
})

test("context fixture",async({context})=>{//to create multiple tabs
    let page1 = await context.newPage()
    await page1.goto("https://demowebshop.tricentis.com/")

    let page2 = await context.newPage()
    await page2.goto("https://www.instagram.com/")
    await page2.waitForTimeout(2000)
})
```

#### When we use the page fixture
Playwright Test provides a browser instance, creates a browser context, and provides a page (tab) inside that context.
We use the page fixture methods to perform actions on that tab.
```typescript
test('Page fixture', async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/');
});```

//Hierarchy: Browser → Context → Page (Tab)

### When we use the context fixture
Playwright Test provides the browser context. The test runner also manages the browser lifecycle, and we can create pages manually inside the provided context.
``` typescript
test('Context fixture', async ({ context }) => {
    const page1 = await context.newPage();
    await page1.goto('https://demowebshop.tricentis.com/');

    const page2 = await context.newPage();
    await page2.goto('https://www.instagram.com/');
});```

Both pages belong to the same context and share relevant cookies and browser storage.
Hierarchy:Browser (managed by Playwright Test) → Context (provided by fixture) → Pages (created manually)

##### When we use the browser fixture
Playwright Test provides the browser instance. We manually create browser contexts and pages using that browser.
``` typescript
test('Browser fixture', async ({ browser }) => {
    const context1 = await browser.newContext();
    const page1 = await context1.newPage();
    await page1.goto('https://demowebshop.tricentis.com/');

    const context2 = await browser.newContext();
    const page2 = await context2.newPage();
    await page2.goto('https://www.instagram.com/');
});```

// 13/10/2026

## Run Commands
1. Run all Test
- npx playwright test

2. Run a specific test file
- npx playwright test filename

3. Run in headed mode
- npx playwright test filename --headed

4. Run a specific test case with respect to title name 
- npx playwright test -grep "title"
-OR   npx playwright test -g "title"(-g is short of -grep)
- title should be unique

5. Run only the test failed in last run
- npx playwright test --last-failed

6. Run on differrent browser
- npx playwright test --project=chromium
- npx playwright test --project=firefox
- npx playwright test --project=webkit

7. Run on multiple browser
- 

8. Show Report
- npx playwright show-report

9. Debug the test in inspector mode 
- npx playwright test --debug
- npx playwright test filepath --debug

## Annotations

1. Annotations are special instructions used to provide additional information about a test and control how Playwright executes it.
2. They help us skip tests, focus on specific tests, mark expected failures, identify tests that need fixing, and increase test timeouts.
3. Annotations can be applied to individual tests or groups of tests, depending on the API.

### `test.skip()`

Skip a test without executing its test body.

```typescript
test('Feature test', async ({ page, browserName }) => {
    test.skip(browserName === 'firefox', 'Not supported in Firefox');
    await page.goto('https://example.com');
});
```

### `test.only()`

Run only the specified test or tests, excluding other tests from the run.

```typescript
test.only('Login test', async ({ page }) => {
    await page.goto('https://example.com');
});
```

### `test.fail()`

Mark a test as expected to fail.

- If the test fails as expected, Playwright reports it as an expected failure.
- If the test unexpectedly passes, Playwright reports it as a failure because the expected failure did not occur.

```typescript
test('Checkout bug', async ({ page }) => {
    test.fail();
    await page.goto('https://example.com');
    // Add the assertion that currently fails.
});
```

### `test.fixme()`

Mark a test as needing a fix and skip its execution.

- `test.skip()` — Skip a test that should not run.
- `test.fixme()` — Skip a test that is known to need fixing.

```typescript
test('Broken checkout test', async ({ page }) => {
    test.fixme();
    await page.goto('https://example.com');
});
```

### `test.slow()`

Triple the default test timeout.

If the default test timeout is 30 seconds, `test.slow()` makes it 90 seconds.

```typescript
test('Generate report', async ({ page }) => {
    test.slow();
    await page.goto('https://example.com');
});
```

### `test.describe()`

Group related tests into a test suite.

```typescript
test.describe('Login functionality', () => {

    test('Valid login', async ({ page }) => {
        await page.goto('https://example.com');
    });

    test('Invalid login', async ({ page }) => {
        await page.goto('https://example.com');
    });

});
```

You can also apply annotations to an entire group:

```typescript
test.describe('Mobile tests', () => {
    test.skip(({ isMobile }) => !isMobile, 'Mobile tests only');

    test('Mobile navigation', async ({ page }) => {
        await page.goto('https://example.com');
    });
});
```

Here, the tests are skipped when the project is not configured for mobile.

### `test.setTimeout()`

Set a specific timeout for a test.

```typescript
test('Checkout test', async ({ page }) => {
    test.setTimeout(60000);

    await page.goto('https://example.com');
});
```

Unlike `test.slow()`, which triples the default timeout, `test.setTimeout()` lets you specify the exact timeout you want.

//14/10/2026
## Browser Controls
1. page.setviewportsize()- sets window size- page.setViewportSize({ width: 1280, height: 720 });
2. page.viewport()- gets the window size
3. page.url()- returns the page url
4. page.title()- returns page title
5. page.goto()- navigate to url
6. context.cookies()- Returns cookies associated with the browser context. You can optionally provide URLs to filter the cookies.
7. browser.newContext()- Create new context(like a fresh browser profile)
8. context.newpage()-create new page/tab.
9. chromium.launch()- Launch browser instance manually for chromium browser.
10. page.screenshot()- screenshot of cuurrent page
11. browser.close()

```typescript
import {test, chromium} from "@playwright/test";

test("browsercontrol",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    let size = page.viewportSize();
    console.log(size);

    await page.setViewportSize({width:800,height:500});
    let newSize = page.viewportSize();
    console.log(newSize);
    await page.waitForTimeout(2000);

    let url = page.url();
    console.log("URL:"+url);

    let title = await page.title();
    console.log("Title of webpage:"+title);
})

test("contextcookies",async({browser})=>{
    const context1 = await browser.newContext();
    const page1 = await context1.newPage();
    await page1.goto("https://demowebshop.tricentis.com/");
    console.log(await context1.cookies());
    console.log("------------------------------------------------------");
    const context2 = await browser.newContext();
    const page2 = await context2.newPage();
    await page2.goto("https://www.w3schools.com/");
    console.log(await context2.cookies());
})

test("chromium",async({})=>{
    let browser = await chromium.launch();// should import chromium
    const context1 = await browser.newContext();
    const page1 = await context1.newPage();
    await page1.goto("https://www.w3schools.com/");
    console.log(await context1.cookies());
    await browser.close();
   
})

test.only("screenshot",async({page})=>{
    await page.goto("https://www.w3schools.com/");

    // Generate a timestamp
    let time = new Date().getTime();

    // Capture a screenshot with the dynamic name
    await page.screenshot({ path: `screenshot/w3schoolSS_${time}.png`});

})
```
//16/10/2026
# Locators
1.Built in getBy methods
2. Locatrs-Selectors-CSS-Xpath

Buil in getBy methods
1.getByAltTest()- To locate an Image,media,audio,vedio using alt attribute
  - page.getByAltTest("text")
  - page.getByAltTest("text",options)- page.getByAltTest("text",{exact:true})

2. getByText()
  - To locate an element by its visible text or text of an element.

3. getByRole()
    - to locate the

- getByLabel()
    - to get an element using its associated <label> text.
    <input id="username">email
    <label for="username">
- getByplaceholder()
    -  Used If i want to locate an input box using a placeholder attribute.
- getBytitle()
    -When I want to locate the element using title attribute.
- getBytestId()
    - If I want to locate an element by using test id attribute.
    - attribute name sould be - data testId
    - If attribute name is differrnt like- data test /datatestpw/datatestIdpw- we have to configure that  in config file.


```typescript
import {expect, Locator, test} from "@playwright/test"

test("getByAltText",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    let logo:Locator = page.getByAltText("Tricentis Demo Web Shop", {exact: true});
    await expect(logo).toBeVisible();
})

test("getByText",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    let text:Locator = page.getByText("Featured Products");
    await expect(text).toBeVisible();
})

test.only("getByRole",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/");
    await page.getByRole("link",{name:'Register'}).click();
    await page.getByRole("radio",{name:'Male', exact:true}).click();
    await page.getByRole("textbox",{name:'First name:'}).fill("Jithin");
    await page.getByRole("textbox",{name:'Last name:'}).fill("Nair");
    await page.getByRole("textbox",{name:'Email:'}).fill("89.jith@gmail.com");
    await page.getByRole("textbox",{name:'Password:', exact:true}).fill("xyz1234");
    await page.getByRole("textbox",{name:'Confirm password:'}).fill("xyz1234");
    await page.pause();

})```

// 21/10/2026

```typescript
test("getByLabel",async({page})=>{
     await page.goto("https://demowebshop.tricentis.com/");
     await page.getByRole("link",{name:'Log in'}).click();
     await page.getByLabel("Email:").fill("xyz@gmail.com");
     await page.getByLabel("Password:").fill("1234");
     await page.waitForTimeout(3000);
})

test("getByPlaceHolder",async({page})=>{
     await page.goto("https://www.amazon.in/");
     await page.getByPlaceholder("Search Amazon.in").fill("mobiles");
     await page.waitForTimeout(3000);
})

test("getByTitle",async({page})=>{
     await page.goto("https://demowebshop.tricentis.com/");
     await page.getByTitle("Show details for Build your own cheap computer").first().click();
     await page.waitForTimeout(3000);
})

test.only("getByTestId",async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    await page.getByTestId("username").fill("Jithin");
    await page.waitForTimeout(3000);
})
```

## Playwright Locators — `getBy...()` Methods- ChatGpt notes

Playwright provides built-in locator methods to find elements on a web page. These methods make tests easier to read, maintain, and debug.

### 1. `getByRole()`

Locates an element based on its **accessible role** and, optionally, its accessible name.

**Syntax:**

```typescript
page.getByRole(role, { name: 'accessible name' });
```

**Example:**

```typescript
page.getByRole('button', { name: 'Login' });
page.getByRole('textbox', { name: 'Email' });
page.getByRole('link', { name: 'Home' });
page.getByRole('checkbox', { name: 'Remember me' });
```

**Common roles:**

| Role | Example element |
|---|---|
| `button` | `<button>Login</button>` |
| `link` | `<a href="/">Home</a>` |
| `textbox` | Text input |
| `checkbox` | Checkbox |
| `radio` | Radio button |
| `heading` | Heading |
| `img` | Image |
| `combobox` | Select or combo box |

**When to use:** Prefer `getByRole()` when the element has a meaningful accessible role and name.

---

### 2. `getByText()`

Locates an element based on the text it contains.

**Syntax:**

```typescript
page.getByText('text');
```

**Example:**

```typescript
page.getByText('Welcome');
page.getByText('Login successful');
page.getByText('Submit', { exact: true });
```

By default, text matching can be case-insensitive and can match a substring. Use `{ exact: true }` when you want an exact text match.

**When to use:** When locating an element using visible text, such as messages, labels, or text displayed on a page.

---

### 3. `getByLabel()`

Locates form controls using their associated label.

**Syntax:**

```typescript
page.getByLabel('label text');
```

**Example:**

```typescript
page.getByLabel('Email');
page.getByLabel('Password');
page.getByLabel('Remember me');
```

**Example HTML:**

```html
<label for="email">Email</label>
<input id="email" type="email" />
```

**When to use:** When interacting with form fields that have associated labels.

---

### 4. `getByPlaceholder()`

Locates an input element using its placeholder text.

**Syntax:**

```typescript
page.getByPlaceholder('placeholder text');
```

**Example:**

```typescript
page.getByPlaceholder('Enter your email');
page.getByPlaceholder('Enter your password');
page.getByPlaceholder('Search');
```

**Example HTML:**

```html
<input type="email" placeholder="Enter your email" />
```

**When to use:** When an input field has a meaningful placeholder and no better locator is available.

**Note:** Placeholder text is not a replacement for a proper accessible label.

---

### 5. `getByAltText()`

Locates elements, typically images, using their `alt` attribute.

**Syntax:**

```typescript
page.getByAltText('alternative text');
```

**Example:**

```typescript
page.getByAltText('Company logo');
page.getByAltText('Profile picture');
```

**Example HTML:**

```html
<img src="logo.png" alt="Company logo" />
```

**When to use:** When locating images or other elements with meaningful alternative text.

**Important:** The correct method name is `getByAltText()`, not `getByAltTest()`.

---

### 7. `getByTestId()`

Locates an element using a test ID attribute in the HTML.

**Syntax:**

```typescript
page.getByTestId('test-id-value');
```

**Example:**

```typescript
page.getByTestId('login-button');
page.getByTestId('email-input');
page.getByTestId('submit-button');
```

**Example HTML:**

```html
<button data-testid="login-button">Login</button>
<input data-testid="email-input" type="email" />
```

By default, Playwright uses the `data-testid` attribute.

#### How to configure a custom test ID attribute

Sometimes an application uses an attribute other than `data-testid`, such as `data-test` or `data-qa`.

You can configure Playwright to use a custom attribute in the `playwright.config.ts` file.

**Example: Configure `data-test`**

```typescript
import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    testIdAttribute: 'data-test',
  },
});
```

Then, use the same `getByTestId()` method in your test:

```typescript
page.getByTestId('login-button');
```

Your HTML should use the configured attribute:

```html
<button data-test="login-button">Login</button>
```

**Example: Configure `data-qa` instead**

```typescript
import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    testIdAttribute: 'data-qa',
  },
});
```

HTML:

```html
<button data-qa="login-button">Login</button>
```

Test:

```typescript
page.getByTestId('login-button');
```

**Important points:**

- Configure `testIdAttribute` inside the `use` section of `playwright.config.ts`.
- The configured attribute name must match the attribute used in the HTML.
- You do not change the `getByTestId()` method name when changing the attribute.
- If no custom attribute is configured, Playwright uses `data-testid`.
- The configuration affects `getByTestId()` throughout the tests that use that Playwright configuration.

**When to use:** When the application has stable test-specific attributes designed to make automated tests reliable.

---

### 8. Using `getBy...()` Locators with Actions

You can use these locator methods with Playwright actions such as `click()`, `fill()`, and `check()`.

```typescript
import { test, expect } from '@playwright/test';

test('Login example', async ({ page }) => {
  await page.goto('https://example.com');

  await page.getByLabel('Email').fill('user@example.com');
  await page.getByLabel('Password').fill('password123');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByText('Welcome')).toBeVisible();
});
```

**Remember:**

- Use `fill()` to enter text into an input.
- Use `click()` to click an element.
- Use `check()` for checkboxes and radio buttons when supported.
- Use `toBeVisible()` to verify that an element is visible.
- Use `await` with asynchronous Playwright actions and assertions as shown above.

---

### 9. Quick Revision Table

| Locator method | Locates elements using |
|---|---|
| `getByRole()` | Accessible role and optional accessible name |
| `getByText()` | Text content |
| `getByLabel()` | Associated form label |
| `getByPlaceholder()` | Placeholder text |
| `getByAltText()` | Alternative text, usually for images |
| `getByTitle()` | `title` attribute |
| `getByTestId()` | Configured test ID attribute; defaults to `data-testid` |

### 10. Best Practices

1. Prefer `getByRole()` when the element has a meaningful accessible role and name.
2. Use `getByLabel()` for form fields with associated labels.
3. Use `getByText()` when visible text is the best way to identify an element.
4. Use `getByPlaceholder()` when a meaningful placeholder is available.
5. Use `getByAltText()` for elements with meaningful alternative text.
6. Use `getByTitle()` when the `title` attribute is suitable for locating the element.
7. Use `getByTestId()` when a stable test-specific attribute is available.
8. Avoid relying on text or attributes that change frequently.
9. If multiple elements match a locator, make it more specific rather than assuming the first match is correct.
10. Remember that Playwright locators are generally resolved when an action or assertion runs, which helps them work with changing pages.

**Interview tip:** Be ready to explain the difference between `getByRole()`, `getByText()`, `getByLabel()`, and `getByTestId()`, and know how to configure a custom `testIdAttribute` in `playwright.config.ts`.


## locator()
- Is a playwright method which is used to locate 
// page.loactor("selectotr)
1. CSS Selector
    - It is used to identify elem
    - elements are identified using id,classname,tagname+id,tagname+classname,tagname+attribute
2. Xpath


// write notes of locator().



// 22/10/2026


### Xpath
    - xpath stands for xml path language.
    - It is multidirectional
    - Two types of xpath are absolute xpath and relative xpath.
#### Relative xpaths
1. xpath by attribute
2. xpath by text()
3. xpath by contains
4. xpath by multiple attributes
5. xpath by surroundings
6. xpath by starts-with
7. xpath by ends-with
8. xpath by index

1. xpath by attribute name value pair.
    - locate the element using attribute.
    - //tagname[@attributename = 'attributevalue].

2. xpath by text()
    - If i want to locate the element by using the visibe text/text of an element ,i will be using xpath by text().
    - //tagname[text()='visible text']

3. xpath by contains
    - locate the element by passing partial amount of attribute value/text value.
    - It is used when attribute value/text value is lengthy or the element is dynamic.
    - //tagname[contains(text(),'text value')].
    - //tagname[contains(@attributename, 'partial attribute value')
    ]
    ```html
    <a>'welcome to playwright batch'</a>
    ```
    - //a[contains(text(),'playwright')]

    ```html
    <a placeholder = 'welcome to 2026'></a>
    ```
    - //a[contains(@placehgolder,'welcome to')]

4. xpath by multiple attributes
    - Locate the element by using multipleattributes and logical operator.
    - //tagname[@attribute1='attribute1 value' and @attribute2='attribute2 value']
    - //tagname[@attribute1='attribute1 value' or @attribute2='attribute2 value']
    - //tagname[@attribute1='attribute1 value' and text()='xyz']

5. strats-with: locate the element by passing the beginning textvalue/attribute value.
    - //input[contains(@placeholder,'Search')]

6. ends-with : locate the element by passing the ending textvalue/attribute value.
    - //input[contains(@placeholder,'Search')]

7. xpath by index : 
    - locate the element based on the idex.
    - (//a[contains(@placeholder,'welcome to')])[index]
    - page.locator("(//input[@value='Add to cart'])[4]")

8. xpath index-last element:
    - (//a[contains(@placeholder,'welcome to')])[last()];
    - page.locator("(//input[@value='Add to cart'])[last()]").click()

9. xpath by index- position:
    - (//a[contains(@placeholder,'welcome to')])[position()=3]
    - page.locator("(//input[@value='Add to cart'])[position()=3]").click();

10. xpath by normalized space: when the element has starting or trailing spaces,locates element  by avoiding the whitespace.
    - //a[normalize-space(text())='Books']

11. xpath by axes: locate the element by based on the relationship between 2 elements.


    
```typescript
import {expect, Locator, test} from "@playwright/test"
// https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
// https://www.saucedemo.com/ 
//https://demowebshop.tricentis.com

test("xpathByAttribute",async({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.locator("//input[@name = 'username']").fill("Admin");
    await page.locator("//input[@type = 'password']").fill("admin123");
    await page.locator("//button[@type = 'submit']").click();
    await page.waitForTimeout(3000);
})

test("xpathByTextMethod",async({page})=>{
    await page.goto("https://www.saucedemo.com/ ");
    await page.locator("#user-name").fill("standard_user");
    await page.locator("//input[@name = 'password']").fill("secret_sauce");
    await page.locator(".submit-button").click();
    await page.locator("//div[text()='Sauce Labs Backpack']").click();
    await page.waitForTimeout(3000);
})

test("xpathByContainsMethod",async({page})=>{
    await page.goto("https://www.amazon.in/");
    await page.locator("//input[contains(@placeholder,'Search')]").fill("iphone");
    await page.locator("//input[@id='nav-search-submit-button']").click();
    await page.locator("//span[contains(text(),'iPhone 17 Pro 256 GB: 15.93 cm (6.3″) Display with Promotion up to 120Hz, A19 Pro Chip')]").first().click();
    await page.waitForTimeout(3000);
})

test.skip("xpathByMultipleAttributes",async({page})=>{
    await page.goto("https://en.wikipedia.org/wiki/Wikipedia");
    await page.locator("//input[@name='search' and contains(@title, 'Search Wikipedia')]").fill("hello");
    await page.waitForTimeout(3000);
})
// skipped 23/10/2026 class- write notes of it.

// 27/10/2026

test("xpathByStartsWith", async({page})=>{
    await page.goto("https://www.amazon.in/");
    await page.locator("//input[starts-with(@placeholder,'Search')]").fill("iphone");
    await page.locator("//input[starts-with(@id,'nav-search')]").click();
    await page.locator("//span[contains(text(),'iPhone 17 Pro 256 GB: 15.93 cm (6.3″) Display with Promotion up to 120Hz, A19 Pro Chip')]").first().click();
    await page.waitForTimeout(3000);
})

test("xpathByIndex",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com");
    await page.locator("(//input[@value='Add to cart'])[4]").click();
    await page.waitForTimeout(3000);
})

test("xpathByIndex-last()",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com");
    await page.locator("(//input[@value='Add to cart'])[last()]").click();
    await page.waitForTimeout(3000);
})

test("xpathByIndex-position()",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com");
    await page.locator("(//input[@value='Add to cart'])[position()=3]").click();
    await page.waitForTimeout(3000);
})
```
// skipped 23/10/2026 class- write notes of it.

// 27/10/2026

## WebElement/ Element Control methods


# Categories of Playwright Locator Methods

| Category | Methods | Purpose |
|---|---|---|
| State-checking methods | `isVisible()`, `isEnabled()`, `isDisabled()`, `isEditable()`, `isChecked()` | Check the current state of an element |
| Action methods | `click()`, `fill()`, `check()`, `uncheck()` | Perform actions on elements |
| Text retrieval methods | `innerText()`, `textContent()`, `allInnerTexts()`, `allTextContents()` | Retrieve text from elements |
| Value retrieval methods | `inputValue()` | Retrieve the current value of an input field |
| Locator collection methods | `count()`, `all()`, `nth()`, `first()`, `last()` | Count, retrieve, or select matching elements |
| Waiting methods | `waitFor()` | Wait for an element to reach a specified state |

1. fill()
    - enter data into textbox.
    - if any data already present,it will remove the existing data before adding new one.
    - It accepts data in String format.

2. type()
    - It enters data along with the existing data.
    - It enters data chracter by chracter.
    - It is deprecated.

3. clear()
    - It clears the data from textfield.

4. click()
    - It performs click actions.
    - It takes no argument.

5. innerText()
    - It is used to retrieve/capture the visible text of an element which is present on the webpage.
    - inner text will be present on webpage and will be between opening and closing tag.
    ```html
    <a> login </a>  // login is inner text which is visible on webpage.
    <a display:hidden>register</a>  //register is not visible on webpage. innerText() cannot retreive text "register".Because its not visible on webpage. Use textContent().
    ```
    - It captures only 1 visible text of an element at a time.
    - In Playwright with TypeScript, innerText() and textContent() are both used to retrieve text from a web element, 
      but they behave differently.
    - Use innerText() when you want to verify the text a user can see on the page.
    - Use textContent() when you need all text nodes, including hidden text, or want to inspect the DOM's text content.
    - InnerText() returns Promise<string>.
    - textContent() returns Promise<string \| null>.

6. allInnerText()
    - It returbs array of String.
    - // page.locator("").allInnerText()
7. allTextContent()
    -
8. inputValue()
    - To capture the data that entered in input field.
    - // page.locator("").inputValue()

9. getAttribute():
    - To capture the attribute value.
    - We have to pass the attribute name to capture attribute value.
    - // page.locator("").getAttribute()

10. all():
    - It retrieves all the elements matching to given locators and returns an array of locator.
    - // let allLocators:Locator[] = page.locator("").all()

```typescript
import {expect, Locator, test} from '@playwright/test';

test("fill", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    await page.locator("//input[@id='small-searchterms']").fill("mobile");
    await page.waitForTimeout(2000);
    await page.locator("//input[@id='small-searchterms']").fill("hello");
    await page.waitForTimeout(2000);
})

test("type", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    await page.locator("//input[@id='small-searchterms']").type("mobile");
    await page.waitForTimeout(2000);
    await page.locator("//input[@id='small-searchterms']").type("hello");
    await page.waitForTimeout(2000);
})

test("clear and click", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    await page.locator("//input[@id='small-searchterms']").fill("mobile");
    await page.waitForTimeout(2000);
    await page.locator("//input[@id='small-searchterms']").clear();
    await page.waitForTimeout(2000);
    await page.locator("//input[@id='small-searchterms']").fill("hello");
    await page.waitForTimeout(2000);
    await page.click("//input['.button-1.search-box-button' and @type='submit']");
    await page.waitForTimeout(2000);
})

test("innerText", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let inText:string = await page.locator("//a[text()='$25 Virtual Gift Card']").innerText();
    console.log(inText);
    await page.waitForTimeout(2000);

    let allText:Locator =  page.locator(".product-title");

    let count: number = await allText.count();
    for(let i=0;i<count;i++){
        console.log(await allText.nth(i).innerText());
    }
})

test("textContent", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    // let inText2:string = await page.locator("//a[text()='$25 Virtual Gift Card']").textContent();
    // console.log(inText2);
    // await page.waitForTimeout(2000);

    let allText:Locator =  page.locator(".product-title");

    let count: number = await allText.count();
    for(let i=0;i<count;i++){
        console.log(await allText.nth(i).textContent());
    }
})

test("allinnerText", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
     let allText:string[] =  await page.locator(".product-title").allInnerTexts();
    console.group(allText);
})

test("allTextContents", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
     let allText:string[] =  await page.locator(".product-title").allTextContents();
    console.group(allText);
})

test("inputValue", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let textField = page.locator("//input[@id='small-searchterms']");
    await textField.fill("mobile");
    console.log(await textField.inputValue());
})

test("getAttribute", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let textField = page.locator("//input[@id='small-searchterms']");
    console.log(await textField.getAttribute("type"));
    console.log(await textField.getAttribute("id"));
    console.log(await textField.getAttribute("class"));
})

test("all", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let allText:Locator[] =  await page.locator(".product-title").all();
    for(let a of allText){
        console.log(await a.innerText());
    }
})
```

## Test Cases
### testcase1 
1. navigate to demowebshop 
2. locate all the link
3. print all the visible text of link on console(innertext) without all()
```typescript
test("ass",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
 let link= page.locator("//a")
 const count=await link.count()//95
 for(let i=0;i<count;i++){
        console.log(await link.nth(i).innerText())
     }
})
```

### testcase2
1. navigate to saucedemo 
2. login 
3. locate all 6 addtocart button and add that button to cart 
```typescript
test("testcase2", async({page})=>{
    await page.goto("https://www.saucedemo.com/ ");
    await page.locator("#user-name").fill("standard_user");
    await page.waitForTimeout(2000);
    await page.locator("//input[@name = 'password']").fill("secret_sauce");
    await page.waitForTimeout(2000);
    await page.locator(".submit-button").click();
    let addToCartButtons:Locator =  page.locator("//button[contains(@class,'btn_inventory ')]");
    let count = await addToCartButtons.count();

    for(let i=0;i<count;i++){
        await addToCartButtons.nth(i).click();
    }

    await page.waitForTimeout(2000);
})
```

### testcase3[xpath by position]
1. navigate to demowebshop 
2. locate all 6 productname 
3. print visible text only of last 2 product 
```typescript
test("ass1",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
  let allproduct:Locator[]=await 
  page.locator("(//h2[@class='product-title'])[position()>4]").all()
  for(let a of allproduct){
    console.log(await a.innerText())
  }
}) 
```
//29/20/2026
## WebElement/ Element Control methods
11. isVisible():
    - used to check whether element is visible or not.
    - It doesnt have auto wait mechanism.
    
12. isEnabled():
    - To check whether element is enabled or not.
    - element is available on webpage but is not taking action.
    - for example a login button,button is disabled until password entered is more than 6chracters.
    - doesnt have auto wait mechanism.

13. isDisabled():
    - To check whether element state itself is disable dor not.
    - doent have auto wait mechanism.

14. isEditable():
    - To check whether text field is editable or not.
    - doesnt have auto wait mechanism.

15. check():
    - To select checkbox or radiobox

16. uncheck():
    -

17. isChecked():
    - No autowait

18. waitFor():
    - locator.waitFor() pauses the execution of the test until the specified element state is reached or the timeout expires.
    - It takes two arguments-state and max timeout
    states checked are: 
        1. Visible: The element is attached to the DOM and has a visible bounding box, with no visibility: hidden.
        2. hidden: The element is either hidden or detached from the DOM.
        3. attached: The element exists in the DOM, whether visible or hidden.
        4. dettached: 	The element is no longer present in the DOM.
    - if no state passed-default state for which it wait is visible.
    - default max timeout is 0sec.
    - Useful for waiting for elements to appear, disappear, or be added to or removed from the DOM.
    ```typescript
    //Wait until an element is visible
    //Playwright waits up to 10 seconds for the button to become visible. If it becomes visible sooner, execution continues immediately.
    const loginButton = page.locator("#login");
    await loginButton.waitFor({state: "visible",timeout: 10000});
    await loginButton.click();

    //Wait until an element disappears
    //This is useful when waiting for a loading spinner to disappear. The condition is also satisfied if the spinner is removed from the DOM.
    const loader = page.locator(".loading");
    await loader.waitFor({state: "hidden",timeout: 30000});

    //Wait until an element is attached to the DOM
    //The test continues when the element is present in the DOM, even if it is hidden.
    await page.locator("#message").waitFor({state: "attached"});
    ```

``` typescript
test("isVisible", async({page})=>{
    await page.goto("https://www.saucedemo.com/ ");
    await page.locator("#user-name").fill("standard_user");
    await page.locator("//input[@name = 'password']").fill("secret_sauce");
    await page.locator(".submit-button").click();
    let img = page.locator("[alt = 'Sauce Labs Backpack']");
    await page.waitForTimeout(3000);
    console.log(await img.isVisible());
})

test("isEnable", async({page})=>{
    await page.goto("https://www.instagram.com/ ");
    await page.locator("[name='email']").fill("Jithin");
    await page.locator("[name='pass']").fill("123");
    let button = page.locator("[aria-label='Log In']");
    console.log(`Button enabled:${await button.isEnabled()}`)
})

test("isDisabled", async({page})=>{
    await page.goto("https://www.instagram.com/ ");
    await page.locator("[name='email']").fill("Jithin");
    await page.locator("[name='pass']").fill("123");
    let button = page.locator("[aria-label='Log In']");
    console.log(`Button disabled:${await button.isDisabled()}`)
})

test("isEditable", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/")
    let inputField = page.locator("inut#small-searchterms");
    console.log(`Input field editable:${inputField.isEditable()}`);
})

test("check and uncheck", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.locator("#male").check();
    await page.locator("#sunday").check()
    await page.locator("#saturday").check()
    await page.waitForTimeout(3000);
    await page.locator("#sunday").uncheck()
    await page.locator("#saturday").uncheck()
    await page.waitForTimeout(3000);
})

test.only("isChecked", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    let checkBox = page.locator("#male");
    console.log(`Is Checkbox checked:${await checkBox.isChecked()}`);//false
    await checkBox.check();
    console.log(`Is Checkbox checked:${await checkBox.isChecked()}`);//true

})

test.only("waitFor", async({page})=>{
    await page.goto("https://www.saucedemo.com/ ");
    await page.locator("#user-name").fill("standard_user");
    await page.locator("//input[@name = 'password']").fill("secret_sauce");
    await page.locator(".submit-button").click();
    let img = page.locator("[alt = 'Sauce Labs Backpack']");
    console.log(await img.isVisible());
    await page.locator("[alt = 'Sauce Labs Backpack']").waitFor({state:'visible',timeout:1000});
    console.log(await img.isVisible());
    await page.waitForTimeout(3000);
})
```
    
### Testcase
1. select all checkboxes.
2. deselect tuesday and wednesday

``` typescript
test.only("checkboxes", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    let checkBoxes: Locator[] = await page.locator("//input[@class='form-check-input' and @type='checkbox']").all();

    for (let checkBox of checkBoxes) {
        await checkBox.check();
    }
    for (let checkBox of checkBoxes) {
        let id = await checkBox.getAttribute("id");

        if (id === "tuesday" || id === "wednesday") {
            await checkBox.uncheck();
        }
    }
})
```

## Assertions
- To verify actual result matches with the expected result.
- We can perform validation using if-else+operators ,but it doesnt have the capability to fail a test case.
- argument: page/locator/value/{custom message}
- when we are asseerting on page or locator,we need to use await.
- await expect(page/locator/value/custom message).assertionmethod().

### Differrent Types of Assertions
1. Auto retrying assertion
- Automatically it will check a condition again and again ,until it becomes true/passed/timeout is matched.
- It is having autowaiting mechanism for 5sec.
- We can increase or decrease the timeout.
```typescript
await expect(page.locator("#email")).toBeVisible();
await expect(page.locator("#email")).toHaveValue("test@gmail.com");
await expect(page.locator("#login")).toBeEnabled();
```

2. Non retrying assertion

3. Negating assertion
4. Soft assertion

#### Retrying Assertion methods

| Method                          | One-sentence use                                                              |
| ------------------------------- | ----------------------------------------------------------------------------- |
| `toBeVisible()`                 | Verifies that an element is visible on the page.                              |
| `toBeHidden()`                  | Verifies that an element is hidden or detached from the DOM.                  |
| `toBeAttached()`                | Verifies that an element is attached to the DOM.                              |
| `toBeEnabled()`                 | Verifies that an element is enabled.                                          |
| `toBeDisabled()`                | Verifies that an element is disabled.                                         |
| `toBeEditable()`                | Verifies that an element is editable.                                         |
| `toBeFocused()`                 | Verifies that an element has keyboard focus.                                  |
| `toBeChecked()`                 | Verifies that a checkbox or radio button is checked.                          |
| `toBeInViewport()`              | Verifies that an element is within the viewport.                              |
| `toHaveText()`                  | Verifies that an element contains the expected text.                          |
| `toContainText()`               | Verifies that an element contains a particular text.                          |
| `toHaveValue()`                 | Verifies that an input field has the expected value.                          |
| `toHaveValues()`                | Verifies that a multi-select element has the expected selected values.        |
| `toHaveAttribute()`             | Verifies that an element has the expected attribute and value.                |
| `toHaveClass()`                 | Verifies that an element has the expected CSS class.                          |
| `toHaveCSS()`                   | Verifies that an element has the expected CSS property value.                 |
| `toHaveCount()`                 | Verifies that the locator matches the expected number of elements.            |
| `toHaveId()`                    | Verifies that an element has the expected ID.                                 |
| `toHaveJSProperty()`            | Verifies that an element has the expected JavaScript property value.          |
| `toHaveRole()`                  | Verifies that an element has the expected ARIA role.                          |
| `toHaveAccessibleName()`        | Verifies that an element has the expected accessible name.                    |
| `toHaveAccessibleDescription()` | Verifies that an element has the expected accessible description.             |
| `toHaveScreenshot()`            | Verifies that the page or element screenshot matches the expected screenshot. |

```typescript
import {expect, Locator, test} from "@playwright/test"

test("withoutAssertion1",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com");
    let actualUrl:string = page.url();
    let expectedUrl:string= "https://demowebshop.tricentis.com";
    console.log(actualUrl);
    console.log(expectedUrl);
    if(actualUrl==expectedUrl){
        console.log("passed");// both console and report prints passed
    }else{
        console.log("fail");
    }
})

test("withoutAssertion2",async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    let actualUrl:string = page.url();
    let expectedUrl:string= "https://demowebshop.tricentis.com";
    if(actualUrl==expectedUrl){
        console.log("passed");// console show failed but report shows passed.because if else doesnt have the capability to fail a test case.
    }else{
        console.log("fail");
    }
})

test("withAutoRetryAssertion",async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    let actualUrl:string = page.url();
    let expectedUrl:string= "https://demowebshop.tricentis.com";
    await expect(page).toHaveURL(expectedUrl);// Fails both tescase  and report shows fail.
})

test("toHaveTitle",async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    await expect(page).toHaveTitle("Swag Labs");// Pass  tescase  and report shows pass.
})

test("toBeVisible",async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    let logo:Locator = page.locator("//div[@class='login_logo']");
    await expect(logo).toBeVisible();// Pass  tescase  and report shows pass.
})

test("toHaveValue",async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    let textField:Locator = page.locator("//input[@id='user-name']");
    textField.fill("Jithin")
    await expect(textField).toHaveValue("Jithin");// Pass  tescase  and report shows pass.
})

test("toHaveText",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com");
    let productTitle:Locator = page.locator("//a[.='$25 Virtual Gift Card']");
    await expect(productTitle).toHaveText("$25 Virtual Gift Card");// Pass  tescase  and report shows pass.
})

test("toContainText",async({page})=>{
     await page.goto("https://demowebshop.tricentis.com");
    let productTitle:Locator = page.locator("//a[.='$25 Virtual Gift Card']");
    await expect(productTitle).toContainText("Virtual Gift");// Pass  tescase  and report shows pass.
})

test.only("toHaveScreenShot",async({page})=>{
    // Playwright captures a fresh screenshot.
    // Compares it against homepage.png.
    // If the screenshots match within the configured tolerance, the test passes.
    // If there is a significant difference, the test fails.
    await page.goto("https://demowebshop.tricentis.com");
    await expect(page).toHaveScreenshot("homepage.png");// Pass  tescase  and report shows pass.
})
```
2. Non Retrying Assertion
- In Playwright, non-retrying assertions are assertions that execute once immediately and do not wait for the expected condition to become true.
- They are useful for checking values that are already available, rather than waiting for UI changes.
- This type of assertion checks the condition only once.
- If the condition is true,test case is passed else its failed.
- It doesnt have autowait mechanism or default time.
- Auto retrying assertions are used on page and locator,while non retrying are used to verift values.

//skipped classes on 03,0,05 of november 2026.get the notes.

### Page based wait
2. Page based wait
- It is used to pause the script until the page reaches the specific load state.
- load state
    - documentloaded = wait until the document is loaded
    - load = wait until th epage(html,css,js)
    - networkidle= wait until all the network request finish.

 ```typescript
 import {expect, Locator, test} from "@playwright/test"

test("waitForLoadState",async({page})=>{
    await page.goto("https://amazon.in");
    await page.locator("#nav-cart-count-container").click();
    // await page.waitForLoadState('documentloaded');
    // await page.waitForLoadState('load');
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/cart/)
})
```
3. waitForEvent = It is used to wait until specific event happend on page or browser.
- event can be- tab opening,prompt appears
- enetname = download/dialog
```typescript
test.only("waitForEvent", async ({ page }) => {
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0");
    await page.locator("#writeArea").fill("Im downloading a file");
    let[downloadFile] = await Promise.all([
        page.waitForEvent('download'),
        page.locator("#downloadButton").click()
    ]);

    console.log(await downloadFile.path());
});
```
### Custom Wait
### Custom Wait – `page.waitForFunction()`
- It is used when we want Playwright to wait for a user-defined condition to become true.
- `page.waitForFunction()` executes JavaScript in the browser context and waits until the specified function returns a truthy value.
- Playwright repeatedly evaluates the function until the condition becomes true or the timeout expires.
- It works with the **browser page's JavaScript environment (DOM and browser APIs)**, rather than directly interacting with Playwright locators.
- It is working directly on dom,not on webpage.
```typescript
await page.waitForFunction(() => {
    return document.title === "Dashboard";
});
```

**Why is it generally less recommended?**
- It repeatedly evaluates the JavaScript condition.
- It can make test scripts harder to read and maintain.
- It may introduce unnecessary complexity.
- Playwright already provides built-in auto-waiting and locator assertions for most common scenarios.

**When should we use it?**
- When we need to wait for a custom browser-side condition that cannot be conveniently handled using built-in Playwright methods.
```typescript
await page.waitForFunction(() => {
    return document.querySelectorAll(".product").length === 5;
});
```
```typescript
await page.waitForFunction(() => {
    return document.title === "Dashboard";
});
```
```typescript
test.only("customwait",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator("#nav-cart-count-container").click()
    await page.waitForFunction(()=>{
         return document.readyState==="complete"
    })
    await expect(page).toHaveURL(/cart/)
})

test.only("custom1",async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator("input#twotabsearchtextbox").fill("shoes")
    await page.waitForFunction(()=>{
        let element= document.querySelectorAll(".s-suggestion-container")
        element.length>1
    })
    let autosuggestion:string[]=await page.locator("//div[@role='row']").allInnerTexts()
    console.log(autosuggestion)
})
```
## Mouse Action
1. **click()**= perform click action
- It performs left click
- await page.locator("#id").click()
- click methods takes many arguments-button,clicklunt,modifier,delay
- arguments
    1) button:describes which button should be clicked.left/right/middle.
    2) clickCount: number of mouse clicks.
    3) modifier:click+modifier key.
    4) delay:in between mouse button press and release.

2. **await page.mouse.click(x,y,{})**-we use coordinates instead of locator.
- boundingbox() -gives x ,y coordinates and width and height.If no element present ,it will return null.
```typescript
const box = await page.locator("#id").boundingBox();

if (box === null) {
    console.log("Element not found or not visible");
} else {
    console.log("X coordinate: " + box.x);
    console.log("Y coordinate: " + box.y);
    console.log("Width: " + box.width);
    console.log("Height: " + box.height);
}
```
```typescript
//"https://demoapps.qspiders.com/ui/download?sublist=0"
import {expect, Locator, test} from "@playwright/test"

test.only("click", async ({ page }) => {

    // Normal left click
    await page.goto("https://demoapps.qspiders.com/ui/button?sublist=0");
    await page.locator("#btn").click();
    await expect(page.locator(".text-green-600"))
        .toContainText("You selected");

    //Right click
    //Method 1: Using locator click
    // Playwright identifies the element using its locator.
    // Automatically calculates the element's clickable position.
    // Performs the right-click.
    // You don't need to calculate coordinates manually.
    await page.goto(
        "https://demoapps.qspiders.com/ui/button/buttonRight?sublist=1"
    );
    
    await page.locator("#btn_a").click({
        button: "right",
        clickCount: 2,
        delay: 1000
    });

    await page.locator("//div[text()='Yes']").click();

    // Method 2: Using boundingBox and mouse.click
    // locator() identifies the element.
    // boundingBox() gets its coordinates and dimensions.
    // page.mouse.click() clicks at the specified X and Y coordinates.
     await page.goto(
        "https://demoapps.qspiders.com/ui/button/buttonRight?sublist=1"
    );
    const box = await page.locator("#btn_a").boundingBox();

    await page.mouse.click(
        box!.x + box!.width / 2,
        box!.y + box!.height / 2,
        { button: "right" }
    );

    await page.locator("//div[text()='Yes']").click();

    await expect(page.locator(".text-green-600"))
        .toContainText("You selected");
    // Locator.click() is used to interact directly with an element, whereas page.mouse.click() is used to perform a mouse click at specific X and Y coordinates. We use page.mouse actions when we need coordinate-level control, such as canvas interactions, drawing or clicking a specific position
});

```
3. **doubleClick** = used to perform doubleclick.
- await page.loactor().dblclick()-locator based click(element action)
- 
```typescript
test.only("doubleclick", async ({ page }) => {

    // double click using locator.click()
    await page.goto("https://demoapps.qspiders.com/ui/button/buttonDouble?sublist=2");
    await page.locator("#btn_a").click({clickCount:2});
    await expect(page.locator(".text-green-600"))
        .toContainText("You selected");

    //double click using normal click+ coordinate based click
     await page.goto(
        "https://demoapps.qspiders.com/ui/button/buttonDouble?sublist=2"
    );
    const box2 = await page.locator("#btn_a").boundingBox();

    await page.mouse.click(
        box2!.x + box2!.width / 2,
        box2!.y + box2!.height / 2,
        { button: "left", clickCount:2 }
    );

    await expect(page.locator(".text-green-600"))
        .toContainText("You selected");
    

     // double click using locator.dblclick()
    await page.goto("https://demoapps.qspiders.com/ui/button/buttonDouble?sublist=2");
    await page.locator("#btn_a").dblclick();
    await expect(page.locator(".text-green-600"))
        .toContainText("You selected");

    //double click using dblclick+ coordinate based click
     await page.goto(
        "https://demoapps.qspiders.com/ui/button/buttonDouble?sublist=2"
    );
    const box3 = await page.locator("#btn_a").boundingBox();

    await page.mouse.dblclick(
        box3!.x + box3!.width / 2,
        box3!.y + box3!.height / 2,
    );

    await expect(page.locator(".text-green-600"))
        .toContainText("You selected");
});
```
4. **hovering** - moving the mouse pointer /mouse cursor over an element.
- locator based method: await page.locator().hover()
- mouse class method- mouse.move(x,y)

5. **clickandhold** 
- mouse.down(): press and hold.
- mouse.up():release the control.
```typescript
test.only("hovering", async ({ page }) => {
    await page.goto("https://demoapps.qspiders.com/ui/button/buttonDouble?sublist=0");
    //hovering using locator based method
    await page.locator("#circle").hover();
    //hovering using mouse class
    let circle = await page.locator("#circle").boundingBox();
    await page.mouse.move(circle!.x + circle!.width / 2,circle!.y + circle!.height / 2);
    await page.mouse.down();
    await page.waitForTimeout(2000);
    await page.mouse.up();
});
```

6. **dragAndDrop**
- locator based method:
```typescript
let source = await page.locator("source")
let target = await page.locator("target")
await source.dragTo(target);
```
```typescript
test.only("drag and drop",async({page})=>{
  await page.goto("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2")
  //loactor based dragto
  let source= page.locator("//div[text()='Mobile Charger']")
  let target=page.locator("//div[text()='Mobile Accessories']/parent::div")
  await source.dragTo(target)
  await page.waitForTimeout(2000)

  //mouse action
  let box=await page.locator("//div[text()='Mobile Charger']").boundingBox()
  await page.mouse.move(box!.x+box!.width/2,box!.y+box!.height/2)
  await page.mouse.down()
  let target=await page.locator("//div[text()='Mobile Accessories']/parent::div").boundingBox()
  await page.mouse.move(target!.x+target!.width/2,target!.y+target!.height/2)
  await page.mouse.up()
  await page.waitForTimeout(2000)

  //hover,up down
  await page.gotto("https://demoapps.qspiders.com/ui/clickHold?sublist=0");
  await page.locator("//div[text()='Mobile Charger']").hover()
  await page.mouse.down()
  await page.locator("//div[text()='Mobile Accessories']/parent::div").hover()
  await page.mouse.up()
  await page.waitForTimeout(2000)
})
```
7. **scrolling**-scroll the webpage left,right,up,down
- locator based method: scrollIntoViewIfNeeded()
- mouse action: mouse.wheel(x,y)

``` typescript
test.only("scrolling",async({page})=>{
  await page.goto("https://demoapps.qspiders.com/ui/scroll/newTabVertical")
  //wheel
  await page.mouse.wheel(0,1000)
  await page.waitForTimeout(2000)
  await page.mouse.wheel(0,-500)

  //locator based method
  await page.goto("https://doodles.google/")
  await page.locator("#monthDropdown").scrollIntoViewIfNeeded()
  await page.waitForTimeout(2000)
})
```

### test case
- //https://demoapps.qspiders.com/ui/slider?sublist=0
- slide the bar to value 109.95
```typescript
test.only("slider", async ({ page }) => {

    await page.goto("https://demoapps.qspiders.com/ui/slider?sublist=0");

    let slider = page.locator("input[type='range']");

    let boundingBox = await slider.boundingBox();

    if (!boundingBox) {
        throw new Error("Slider not found");
    }

    let targetValue = 109;
    let minValue = 0;
    let maxValue = 6000;

    let percentage = (targetValue - minValue) / (maxValue - minValue);

    let startX = boundingBox.x;
    let targetX = boundingBox.x + (boundingBox.width * percentage);

    let y = boundingBox.y + (boundingBox.height / 2);

    await page.mouse.move(startX, y);
    await page.mouse.down();
    //await page.mouse.move(targetX, y, { steps: 10 });
    await page.mouse.move(targetX, y);
    await page.mouse.up();

});
```
```typescript
test("slider using fill", async ({ page }) => {

    await page.goto("https://demoapps.qspiders.com/ui/slider?sublist=0");

    let slider = page.locator("input[type='range']");

    await slider.fill("109");

});
```
## Keybpoard actions
- Keyboard actions are used to stimulate userinteraction with the keyboard,such as typing the text,pressing ,selecting the text using
 using any shortcut keys.
1) keyboard class
- keyboard.type(text): types text into a focused element,that too character by character.
  element become focused only agter clicking on it or performing focus() on it.
  ```typescript
  await page.locator("").click()
  await page.keyboard.type("Jithin")
  ```
- keyboard.insertText(): this method inserts texts directly into the focused element in one go,like pasting.

  ```typescript
  await page.locator("").focus()
  await page.keyboard.insertText("Jithin")
  ```
- keyboard.press(): It presses and release a single key or combination of keys on the focus element.
  press does- press,click and hold,and then release.
```typescript
  await page.keyboard('enter');
  await page.keyboard('control+A');
  ```
- keyboard.down():To press a single key.
  It is used to press on the key and click and hold.use keyboard.up to release.
```typescript
  await page.keyboard.down('enter');
  await page.keyboard.up('enter');
  ```
- keyboard.up():To release the key thats .
```typescript
  await page.keyboard.down('enter');
  await page.keyboard.up('enter');
  ```
# Dropdowns in Playwright

## 1. Types of Dropdowns

There are four major types of dropdowns:

1. **Standard Dropdowns**
2. **Multi-Select Dropdowns**
3. **Custom Dropdowns**
4. **Auto-Suggestion Dropdowns**

### 1.1 Static Dropdowns

The following dropdowns are generally considered static dropdowns:

- Standard Dropdowns
- Multi-Select Dropdowns
- Custom Dropdowns

### 1.2 Dynamic Dropdowns

- Auto-Suggestion Dropdowns

Auto-suggestion dropdowns are dynamic because their options are generated or updated based on the user's input.

---

## 2. Standard Dropdowns

### 2.1 What are Standard Dropdowns?

- Standard dropdowns are built using the HTML `<select>` tag and `<option>` tags.
- They allow users to select only one value at a time.
- Playwright provides the `selectOption()` method to handle standard dropdowns.

### 2.2 Ways to Select Options

Playwright allows us to select an option using three approaches:

1. **By Value**
2. **By Index**
3. **By Label**

#### 1. Select by Value

Select an option using its `value` attribute.

```typescript
await page.locator("#dropdown").selectOption({ value: "india" });
```

#### 2. Select by Index

Select an option using its index position.

```typescript
await page.locator("#dropdown").selectOption({ index: 2 });
```

**Note:** Indexing starts from `0`.

- Index 0 → First option
- Index 1 → Second option
- Index 2 → Third option

#### 3. Select by Label

Select an option using its visible text.

```typescript
await page.locator("#dropdown").selectOption({ label: "India" });
```

### 2.3 Important Points

- `selectOption()` works with HTML `<select>` elements.
- Standard dropdowns generally allow only one selection.
- Indexing starts from zero.
- We can use value, index, or label to select an option.

```typescript
test("Standard Dropdown-Singleselect", async ({ page, context }) => {
    await page.goto("https://demoapps.qspiders.com/ui/dropdown?sublist=0");

    let countryLocator = page.locator("#select3");
    await countryLocator.selectOption({index:7})

    let stateLocator = page.locator("#select5");
    await stateLocator.selectOption({value:"Kerala"})

    // let cityLocator = page.locator("#select3");
    // await cityLocator.selectOption({label:"Alappuzha"})

    await page.waitForTimeout(2000);
});
```
## 3. Multi-Select Dropdowns
- Multi-select dropdowns allow users to select multiple options from a dropdown list.
- Unlike standard dropdowns, users can select more than one option at a time.
- In HTML, multi-select dropdowns are generally created using the "<select>" tag with the multiple attribute.
- Playwright provides the selectOption() method to select multiple options.
- <select id="skills" multiple>
  <option value="java">Java</option>
</select>

### 3.3 Ways to Select Multiple Options
Playwright allows us to select multiple options using the following approaches:

#### 1. Select by Value
Select multiple options using their value attributes.
```typescript
await page.locator("#skills").selectOption([{ value: "java" },{ value: "python" },{ value: "sql" }]);
```
#### 2. Select by Label
Select multiple options using their visible text.
```typescript
await page.locator("#skills").selectOption([{ label: "Java" },{ label: "Python" },{ label: "SQL" }]);
```
#### 3. Select by Index
Select multiple options using their index positions.
```typescript
await page.locator("#skills").selectOption([{ index: 0 },{ index: 2 },{ index: 3 }]);
```
Note: Indexing starts from 0.

#### 3.4 Selecting All Options
We can select all options by passing an array of values.
```typescript
await page.locator("#skills").selectOption(["java","python","javascript","sql"]);
```
#### 3.5 Deselect All Options
Use selectOption([]) to deselect all selected options.
```typescript
await page.locator("#skills").selectOption([]);
```
#### 3.6 Deselect a Specific Option
Use locator.selectOption() to select the remaining options, excluding the option you want to deselect.
```typescript
await page.locator("#skills").selectOption([{ value: "java" },{ value: "sql" }]);
```
For example, if Java, Python, and SQL were selected, this will leave Java and SQL selected and deselect Python.
```typescript
test.skip("Standard Dropdown-MultiSelect", async ({ page }) => {

    await page.goto(" https://demoapps.qspiders.com/ui/dropdown/multiSelect?sublist=1 ");
   
    let multiSelect = page.locator("#select-multiple-native");

    // Select multiple options by Index
    await multiSelect.selectOption([
        { index: 0 },
        { index: 2 },
        { index: 3 }
    ]);

    await page.waitForTimeout(2000);

    // Deselect All
    await multiSelect.selectOption([]);

    await page.waitForTimeout(2000);

    // Select multiple options by Value
    await multiSelect.selectOption([
        { value: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops" },
        { value: "Mens Casual Premium Slim Fit T-Shirts" },
        { value: "Mens Cotton Jacket" }
    ]);

    await page.waitForTimeout(2000);

    // Deselect All
    await multiSelect.selectOption([]);

    await page.waitForTimeout(2000);

    // Select multiple options by Label
    // await multiSelect.selectOption([
    //     { label: "Fjallraven - Foldsac..." },
    //     { label: "Mens Casual Premium ..." },
    //     { label: "Mens Cotton Jacket..." }
    // ]);

    await page.waitForTimeout(2000);

});
```

### 4. Custom Dropdowns in Playwright
- Custom dropdowns are dropdowns that are not created using the standard HTML select tag.
- They are generally created using HTML elements like div, span, li, ul, and input.
- They are designed and styled using CSS, JavaScript, or frameworks.
- Unlike standard dropdowns, we cannot directly use Playwright's selectOption() method.
- We interact with custom dropdowns using Playwright locator methods such as click(), locator(), filter(), and getByText().

#### 4.1 How to Handle Custom Dropdowns?
We generally follow these steps:
1. Locate the dropdown element.
2. Click on the dropdown to open it.
3. Wait for the dropdown options to become visible.
4. Locate the required option.
5. Click on the required option.
6. Verify that the option is selected.

```typescript
test("custom dropdown", async ({ page, context }) => {
    await page.goto("https://demoqa.com/select-menu");

    await page.locator("#selectOne").click();
    await page.locator("//div[text()='Mr.']").click();

    await page.waitForTimeout(2000);
});
```
### 5. Auto-Suggestion Dropdowns in Playwright
#### 5.1 What are Auto-Suggestion Dropdowns?
- Auto-suggestion dropdowns are dropdowns in which options are dynamically generated or displayed based on the text entered by the user.
- They are also called Autocomplete Dropdowns or Searchable Dropdowns.
- When a user starts typing in the input field, matching suggestions appear automatically.
- The suggestions may come from an API, database, or predefined list.
- Unlike standard dropdowns, we generally interact with auto-suggestion dropdowns using fill(), type(), and click() methods.
- We cannot directly use selectOption() unless the dropdown contains an actual HTML select element.

```html
<input type="text" id="country" placeholder="Search Country">

<ul class="suggestions">
    <li>India</li>
    <li>Indonesia</li>
    <li>Iceland</li>
    <li>Ireland</li>
</ul>
```

#### 5.2 How to Handle Auto-Suggestion Dropdowns?

1. Locate the input field.
2. Enter the required text using fill() or type().
3. Wait for the suggestions to appear.
4. Locate the required suggestion.
5. Click on the required suggestion.
6. Verify that the selected value is displayed in the input field.
```typescript
test("Auto-Suggestion Dropdown", async ({ page }) => {

    await page.goto("https://example.com");

    // Locate input field
    let searchBox = page.locator("#country");

    // Enter text
    await searchBox.fill("Ind");

    await page.waitForTimeout(2000);

    // Select required suggestion
    await page.getByText("India", { exact: true }).click();

    await page.waitForTimeout(2000);

});
```

```typescript
test.only("autosuggestion dropdown",async({page})=>{
  await page.goto("https://www.amazon.in/")
  await page.locator("#twotabsearchtextbox").fill("shoes")
  let allsug=await page.locator("//div[@role='row']").all()
  for(let sug of allsug){
    let text=await sug.textContent()
    if(text?.includes(" for woman"))
      await sug.click()
      break;
  }
})
```
## Test cases
### testcase1
 1. Open the website https://automationexercise.com/products
 2. Hover over the first product
 3. Click the “Add to cart” button that appears in the overlay
 4. WAIT until the popup is visible
 5. Assertion: the popup text is “Your product has been added to cart.”
 ```typescript
 
test.skip("TestCase1", async({page})=>{
    await page.goto("https://automationexercise.com/products");

    const firstProduct = page.locator('.features_items .single-products').first();
    await firstProduct.scrollIntoViewIfNeeded();

    await firstProduct.hover();
    await firstProduct.locator('.product-overlay .add-to-cart').click();

   
    let popUPMessageLocator = page.locator("//div[@id='cartModal']//p[@class='text-center']").first();

    // Assert the text is present
    await expect(popUPMessageLocator).toContainText('Your product has been added to cart.');

    await page.waitForTimeout(2000);
})
```

### Test Case 2:
1. Open the website https://www.easemytrip.com
2. Click on the Departure date field
3. WAIT until the calendar is visible
4. Click on date feb 3
```typescript
test.skip("TestCase2-Easemytrip", async({page})=>{
    await page.goto("https://www.easemytrip.com/");

    expect(page).toHaveTitle("EaseMyTrip : Book Flights, Hotels, Trains, Bus & Holidays");

    let targetMonthYear: string = "February 2027";

    //Enter From City
    let fromLocator = page.locator(".telab",{hasText:"From"});
    await expect(fromLocator).toBeVisible();
    await fromLocator.click();
    let fromCityInputLocator = page.locator("#txtAutoOrgLoc");
    await expect(fromCityInputLocator).toBeVisible();
    await fromCityInputLocator.fill("Bangalore");
    await expect(fromCityInputLocator).toHaveValue("Bangalore");

    //Enter To City
    let toLocator = page.locator(".telab",{hasText:"To"});
    await expect(toLocator).toBeVisible();
    await toLocator.click();
    let toCityInputLocator = page.locator("#txtAutoDesLoc");
    await expect(toCityInputLocator).toBeVisible();
    await toCityInputLocator.fill("Kochi");
    await expect(toCityInputLocator).toHaveValue("Kochi");

    //Click on Departure Date Field
    let fromDateLocator = page.getByText("Departure Date");
    await fromDateLocator.click();

    //Wait for Calendar to Open
    let calendarLocator = page.locator(".month-labels span").first();
    await expect(calendarLocator).toBeVisible();

    let nextButtonLocator = page.locator("#Nxtbtn");

    let currentMonthYear = await calendarLocator.textContent();

    //Click next button,until we have February 2027 in calendar 
    if(currentMonthYear !== targetMonthYear){
        while(true){
            await nextButtonLocator.click();
            currentMonthYear = await calendarLocator.textContent();
            if(currentMonthYear == targetMonthYear){
                break;
            }
        }
    }

    //Click on date 4 Feb 2027.
    let febContainer = page.locator("//div[@class='month-title' and text()=' February 2027 ']/..");
    let dateLocator = febContainer.getByText("4",{exact:true});
    await dateLocator.click();

    await page.waitForTimeout(3000);
})
```

### testcase 3:
1. Open the website https://www.google.com.
2 .locate textfield ,enter play
3 .Click on the suggestion playwright
Assertion: the URL contains playwright

### Test Case: OrangeHRM add an employee and search in the Employee List

1. Open the website https://opensource-demo.orangehrmlive.com
2. Locate the username and password field and enter Admin and admin123
3. Click on the Login button Assertion: the URL contains dashboard
4. Click on PIM in the left menu
5. Click on Add Employee
6. Locate the first name field, enter eg(amruta) and Locate the last name field, enter eg(R)
7. Click on the Save button Assertion: the URL contains viewPersonalDetails
8. Click on Employee List
9. Locate the Employee Name field, enter eg{amruta}
10. Click on the Search button Assertion: the results table shows "amruta"
11. Click on the user dropdown (top right corner)
12. Click on Logout  

// 18/11/2026

Frames

//20/11/2026
## Popup
- Used to give/take infromation to/from user.

### Types of Popups
1. dialog
2. new tab/new window
3. notification popup
4. file upload popup
5. file download
6. authentication popup.

### Dialog Popup
- It is browser generated popup triggered by javascript.
- It is not part of Dom.
- It requires a response,before we can continue on the page.
- Differrent types of Dialog Popup are: alert, confirmation,prompt
- alert-ok
- confirmation- ok+cancel
- prompt- ok+cancel+textfield


#### Alert Popup
- By default dialog popups are dismissed by PLaywright.
- Means- for Alert it clicks Ok.For Confirmation and Prompt it will click on Cancel button.No need to handle it.
- But if we want to click on accept or ok button,or if we want to validate the text or enter our own text
  use 2 event listeners
  1. page.on
  2. page.once

##### Page.on
- Used when we want to handle alert by ourselves.
- page.on('eventname',()=>{validation})
- We have to write it in the beginning of the script.
- Whenever any popup-alert/confirmation/prompt apperas this will handle it.
- It is used to handle all the dialogs triggered during a script execution.

##### Page.once
- Used to lsten for the first event only.So it will handle first event and then destroyed.The remaining events will be autodismissed by playwright.
//Fill notes

// 23/11/2026

// 24/11/2026
## Managing Windows

```typescript

test.only("mutiplewindow", async({browser})=>{
  let context = await browser.newContext()
  let parentpage = await context.newPage()
  await parentpage.goto("https://www.shoppersstack.com/products_page/70")

  //Why Promise.all is used: parentpage.waitForEvent('popup') sets up a listener before .click() fires. 
  // If you called await parentpage.locator("#compare").click() first and waited for 'popup' afterward,
  // a fast popup could open before the listener was attached, causing a race condition/timeout.
  // Promise.all([...]) returns an array of two items, and [childwindows] grabs only the first item—
  // which is the Playwright Page object representing the newly opened popup window.
  // What Each Promise Inside Promise.all Resolves To Index 0 (parentpage.waitForEvent('popup')):
  // Resolves to a Page instance (the first popup tab/window opened from parentpage).
  // Index 1 (parentpage.locator("#compare").click()): Resolves to undefined (.click() does not return a value when finished).
  // So before destructuring, the resolved array looks like: [ popupPage, undefined ]
  // How Array Destructuring [childwindows] Maps It
  // childwindows gets index 0 -> the new popup Page object (so you can call methods like 
  // childwindows. title(), childwindows.url(), childwindows.locator(...), or childwindows.waitForLoadState('load')).
  // Index 1 (undefined) is ignored because you didn't list a second variable name.
  // What If #compare Opens Multiple Popups?Even if clicking #compare opens two or three popup windows, parentpage.
  // waitForEvent('popup') only listens for one 'popup' event and resolves with that first popup Page. 
  // To get every popup that opened, you look at context.pages() (or listen to context.on('page', ...)).
  let [childwindows]=await Promise.all([
    parentpage.waitForEvent('popup'),
    parentpage.locator("#compare").click()
  ])

  // Ensures parentpage is settled after clicking #compare 
  // (in case clicking the button triggered navigation or updated resources on the parent tab).
  await parentpage.waitForLoadState('load')

  // Newly opened popup windows often start on about:blank or load their external page asynchronously after opening. 
  // Waiting for 'load' on childwindows helps make sure the popup's initial content/title is ready before 
  // your for (const pw of allwindow) loop checks await pw.title()
  await childwindows.waitForLoadState('load')
  let allwindow=context.pages()
  console.log("Total Windows:"+allwindow.length)
  for (const [index, win] of allwindow.entries()) {
    console.log(`Window ${index} URL:`, win.url());
  }
//   console.log(allwindow[0].url())
//   console.log(allwindow[1].url())
//   console.log(allwindow[2].url())
//   console.log(allwindow[3].url())

  for(const pw of allwindow){
    const title=await pw.title()
    if(title.includes("Online Shopping Site for Mobiles, Electronics, Furniture, Grocery")){
      await pw.setViewportSize({width:1366,height:768})
      let searchfield= pw.locator("[placeholder='Search for Products, Brands and More']")
      await expect(searchfield).toBeVisible({timeout:40000});
      await searchfield.fill("iphone")
      await expect(searchfield).toHaveValue("iphone")
    }
  }

  await context.close();
})
```
```typescript
test.only("multiple windows2",async({browser})=>{
    //Without await, context1 is a Promise<BrowserContext>, not a BrowserContext instance, 
    // so context1.newPage() throws a TypeError: context1.newPage is not a function.
    let context1  = await browser.newContext();
    let pageOne = await context1.newPage();
    let pageTwo = await context1.newPage();

    await pageOne.goto("https://www.selenium.dev/");
    await expect(pageOne).toHaveURL("https://www.selenium.dev/");
    await pageTwo.goto("https://playwright.dev/java/");
    await expect(pageTwo).toHaveURL("https://playwright.dev/java/");

    let allwindow = context1.pages();

    for(const pw of allwindow){
        let pageTitle = await pw.title();
        if(pageTitle.includes("Playwright")){
            let getStartedLoc = pw.getByRole("link",{name:"Get Started"})
            await expect(getStartedLoc).toBeVisible();
            await getStartedLoc.click();
            await expect(pw).toHaveURL("https://playwright.dev/java/docs/intro");
        }
    }

})
```
### File Upload Popup
```typescript
import {expect, test} from "@playwright/test";
import path from "path"

test("fileUpload", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/")
    //from local system 
    // single file
    await page.locator("#singleFileInput").setInputFiles("D:/PlaywrightCourse/uploadResource/Assertion.txt")
    await page.locator("//button[text()='Upload Single File']").click()
    await expect(page.locator("#singleFileStatus")).toContainText("Assertion.txt")

    //multiple file
    await page.locator("#multipleFilesInput").setInputFiles(["D:/PlaywrightCourse/uploadResource/Assertion.txt",
        "D:/PlaywrightCourse/uploadResource/Commands.txt"])
    await page.locator("//button[text()='Upload Multiple Files']").click()
    await expect(page.locator("#multipleFilesStatus")).toHaveText(/Assertion\.txt[\s\S]*Commands\.txt/)

    //from project
    //single
    await page.locator("#singleFileInput").setInputFiles([path.join(__dirname, "../uploadResource/Assertion.txt")])
    await page.locator("//button[text()='Upload Single File']").click()
    await expect(page.locator("#singleFileStatus")).toContainText("Assertion.txt")

    // //multiple file
    await page.locator("#multipleFilesInput").setInputFiles([path.join(__dirname, "../uploadResource/Assertion.txt"),
        path.join(__dirname, "../uploadResource/Commands.txt"),])
    await page.locator("//button[text()='Upload Multiple Files']").click()
    await expect(page.locator("#multipleFilesStatus")).toHaveText(/Assertion\.txt[\s\S]*Commands\.txt/)

    // //remove
    await page.locator("#multipleFilesInput").setInputFiles([])
    await page.locator("//button[text()='Upload Multiple Files']").click()
    await expect(page.locator("#multipleFilesStatus")).toHaveText("No files selected.")
})
```
 ### Authentication popup
 - Its Browser based popup.Cannot use page fixture.Will have to use browser fixture.
 ```typescript
 test("authenication", async ({ browser }) => {
    let context = await browser.newContext({
        httpCredentials: {
            username: "admin",
            password: "admin"
        }
    })
    let page = await context.newPage()
    await page.goto("https://the-internet.herokuapp.com/basic_auth")
    await expect(page.locator("//p")).toContainText("Congratulations! You must have the proper credentials.")
})
```
### Notification Popup
- Browser level popups triggered by apis.
- These Popups are not inspectable.Hence we have to use Browser fixture to handle them.
- Two types: Wbpush and Permission.
- Permission popup- We need to allow or deny.
- Webpush- We have to send message.
- By default Playwright is going to deny Notifiation popup.

```typescript
import { expect, test } from "@playwright/test"

test("notification", async ({ browser }) => {
    let context = await browser.newContext({
        permissions: ["notifications"]
    })
    //await context.clearPermissions()
    let page = await context.newPage()
    await page.goto("https://demoapps.qspiders.com/ui/browserNot?sublist=0")
    await page.locator("#browNotButton").click()
    let result = await page.evaluate(() => {
        return Notification.requestPermission()
    })
    console.log(result)
})
```

### File Download Popup
```typescript
import { expect, test } from "@playwright/test"
import path from "path"
import fs from "fs"

test.only("waitforevent", async ({page}) => {
    await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
    await page.locator("#writeArea").fill("im downloading a file")
    let [downloadfile] = await Promise.all([
        page.waitForEvent('download'),
        page.locator("#downloadButton").click()
    ])
    console.log(await downloadfile.path())
    console.log(downloadfile.suggestedFilename())

    //store the file in download floder
    // let downloadfolder="D:/PlaywrightCourse/downloadResource"
    // let filename= downloadfile.suggestedFilename()
    // await downloadfile.saveAs(path.join(downloadfolder,filename))

    //local system
    let downloadfolder = "C:/Users/89jit/Downloads"
    let filename = downloadfile.suggestedFilename()
    await downloadfile.saveAs(path.join(downloadfolder, filename))

    //read the data
    let file = path.join(downloadfolder, filename)

    let data = fs.readFileSync(file, 'utf-8')
    expect(data).toContain("im downloading a file")
})
```

## DDT
```typescript
import { expect, test } from "@playwright/test"
import data from "../testdata/data.json"
import multipledata from "../testdata/multipleData.json"
import validAndInvalid from "../testdata/validAndInvalid.json";

// test("singledatadata", () => {
//     console.log(data.url)
//     console.log(data.username)
//     console.log(data.password)
//     console.log(data.assertion)
// })

// test("saucelabloginwithsinglesetofdata", async ({ page }) => {
//     let Url = data.url
//     let Username = data.username
//     let Password = data.password
//     let Assertion = data.assertion
//     await page.goto(Url)
//     await page.locator("#user-name").fill(Username)
//     await page.locator("#password").fill(Password)
//     await page.locator("#login-button").click()
//     await expect(page).toHaveURL(Assertion)
//     await page.waitForTimeout(3000);
// })

// for(const d of multipledata){
//  test(`multiple data:${d.id}`,()=>{
//     console.log(d.id);
//     console.log(d.url);
//     console.log(d.username);
//     console.log(d.password);
//  })
// }
// for(const d of multipledata){
// test.only(`saucelabloginwithmultipledata${d.id}`, async ({ page }) => {
//     let Url = d.url
//     let Username = d.username
//     let Password = d.password
//     let Assertion = d.assertion
//     await page.goto(Url)
//     await page.locator("#user-name").fill(Username)
//     await page.locator("#password").fill(Password)
//     await page.locator("#login-button").click()
//     await expect(page).toHaveURL(Assertion)
//     await page.waitForTimeout(3000);
// })
// }

test.describe.only("validandinvaliddata", () => {
    for (const d of validAndInvalid.valid) {
        test.only(`saucelabloginwithvalid ${d.id}`, async ({ page }) => {
            let Url = d.url
            let Username = d.username
            let Password = d.password
            let Assertion = d.assertion
            await page.goto(Url)
            await page.locator("#user-name").fill(Username)
            await page.locator("#password").fill(Password)
            await page.locator("#login-button").click()
            await expect(page).toHaveURL(Assertion)
        })
    }

    for (const d of validAndInvalid.invalid) {
        test.only(`saucelabloginwithinvalid ${d.id}`, async ({ page }) => {
            let Url = d.url
            let Username = d.username
            let Password = d.password
            let Assertion = d.assertion
            await page.goto(Url)
            await page.locator("#user-name").fill(Username)
            await page.locator("#password").fill(Password)
            await page.locator("#login-button").click()
            await expect(page).toHaveURL(Assertion)
        })
    }
})
```


### ddt- Excel
- VS Code-add extension excel viewer
- npm install exceljs

#### Read Excel
- ​1. create blank work
- ​2. load that file into blank workbook
- ​3. get the control of sheet
​- 4. get row, get the cell
- ​5. read the data

```typescript
import { expect, test } from "@playwright/test"
import excel from "exceljs"
import path from "path"

test.skip("singledata", async () => {
    let book = new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname, "../testdata/data.xlsx"))
    let sheet = book.getWorksheet("singledata")

    //book.getWorksheet("singledata") has the return type Worksheet | undefined in exceljs. 
    // Because strictNullChecks is enabled in most TypeScript setups, 
    // TypeScript refuses to let you call .getRow(2) directly on sheet unless you handle undefined or use !.
    let url = sheet!.getRow(2).getCell(1).toString()
    let username = sheet!.getRow(2).getCell(2).toString()
    let password = sheet!.getRow(2).getCell(3).toString()
    console.log(url)
    console.log(username)
    console.log(password)
})

test.skip("singledatawithlogin", async ({ page }) => {
    let book = new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname, "../testdata/data.xlsx"))
    let sheet = book.getWorksheet("singledata")
    let url = sheet!.getRow(2).getCell(1).toString()
    let username = sheet!.getRow(2).getCell(2).toString()
    let password = sheet!.getRow(2).getCell(3).toString()
    await page.goto(url)
    await page.locator("#user-name").fill(username)
    await page.locator("#password").fill(password)
    await page.locator("#login-button").click()
})

const totalrow = 4
// for (let row = 2; row <= totalrow; row++)
// {
//     test(`mutipledata ${row}`, async ({ page }) => {
//         let book = new excel.Workbook()
//         await book.xlsx.readFile(path.join(__dirname, "../testdata/data.xlsx"))
//         let sheet = book.getWorksheet("multipledata")
//         let url = sheet!.getRow(row).getCell(1).toString()
//         let username = sheet!.getRow(row).getCell(2).toString()
//         let password = sheet!.getRow(row).getCell(3).toString()
//         console.log(url)
//         console.log(username)
//         console.log(password)
//     })
// }

for (let row = 2; row < totalrow; row++)
{
    test(`mutipledata with login${row}`, async ({ page }) => {
        let book = new excel.Workbook()
        await book.xlsx.readFile(path.join(__dirname, "../testdata/data.xlsx"))
        let sheet = book.getWorksheet("multipledata")
        let url = sheet!.getRow(row).getCell(1).toString()
        let username = sheet!.getRow(row).getCell(2).toString()
        let password = sheet!.getRow(row).getCell(3).toString()
        await page.goto(url)
        await page.locator("#user-name").fill(username)
        await page.locator("#password").fill(password)
        await page.locator("#login-button").click()
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    })
}

test("write data", async () => {
    let book = new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname, "../testdata/data.xlsx"))
    let sheet = book.getWorksheet("sheet1")
    if (!sheet)
    {
        sheet = book.addWorksheet("sheet1")
    }
    sheet!.getRow(1).getCell(1).value = "playwright"
    await book.xlsx.writeFile(path.join(__dirname, "../testdata/data.xlsx"))
})
```
### Write to Excel
```typescript
test("write data", async () => {
    let book = new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname, "../testdata/data.xlsx"))
    let sheet = book.getWorksheet("sheet1")
    if (!sheet)
    {
        sheet = book.addWorksheet("sheet1")
    }
    sheet!.getRow(1).getCell(1).value = "playwright"
    await book.xlsx.writeFile(path.join(__dirname, "../testdata/data.xlsx"))
})

test.only("write data back to excel from application", async ({ page }) => {
    let book = new excel.Workbook()
    await book.xlsx.readFile(path.join(__dirname, "../testdata/data.xlsx"))
    let sheet = book.getWorksheet("sheet2")
    if (!sheet)
    {
        sheet = book.addWorksheet("sheet2")
    }
    await page.goto("https://www.amazon.in/")
    await expect(page.getByRole('button',{ name:'Continue shopping'})).toBeVisible();
    await page.getByRole('button',{ name:'Continue shopping'}).click();
    await page.locator("#twotabsearchtextbox").fill("books")
    await page.locator("//div[@role='row']").first().waitFor()
    let data = await page.locator("//div[@role='row']").allTextContents()

    for (let i = 0; i <= data.length; i++)
    {
        sheet!.getRow(i + 1).getCell(1).value = data[i]
    }
    await book.xlsx.writeFile(path.join(__dirname, "../testdata/data.xlsx"))
})
```
## Page Object Model
- A design pattern ,used to organize and manage the code.
- Creates a class for each page and stores locators/Webelements in it.
- Then we call these WebElements into the script.This helps in avoiding hardcoding the elements in scripts.
- Pom- makes Modification eazy, help avoiding Hardcoding, Reusability,Framework maintenance and orgaizing is eazy.

```json
//data.json
{
  "url": "https://www.saucedemo.com/",
  "username": "standard_user",
  "password": "secret_sauce",
  "assertion": "https://www.saucedemo.com/inventory.html"
}
```
```typescript
//loginPage.ts
import { Page, Locator } from "@playwright/test"
class LoginPage {
    page: Page;
    username: Locator;
    password: Locator;
    loginbutton: Locator;

    constructor(page: Page) {
        this.page = page
        this.username = page.locator("#user-name")
        this.password = page.locator("#password")
        this.loginbutton = page.locator("#login-button")
    }

    async loginmethod(url: string, username: string, password: string) {
        await this.page.goto(url)
        await this.username.fill(username)
        await this.password.fill(password)
        await this.loginbutton.click()
    }
}

export default LoginPage
```
```typescript
//loginTest.spec.ts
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
```
## POM+DDT for Registration Page
```json
{
  "url":"https://demoqa.com/automation-practice-form",
  "firstName": "Virat",
  "lastName": "Kohli",
  "email": "virat.kohli@example.com",
  "gender": "Female",
  "mobile": "9876543210",
  "dateOfBirth": "05 Nov 1988",
  "subjects": ["Maths", "English"],
  "hobbies": ["Sports","Reading"],
  "picture": "D:/PlaywrightCourse/testdata/mytextfile.txt",
  "currentAddress": "xyz, New Delhi",
  "state": "Haryana",
  "city": "Panipat"
}
```
```typescript
import { Page, Locator, expect } from "@playwright/test";

class RegistrationPage2 {
    page: Page;
    firstNameInput: Locator;
    lastNameInput: Locator;
    emailInput: Locator;
    mobileInput: Locator;
    dateOfBirthInput: Locator;
    subjectsInput: Locator;
    uploadPictureInput: Locator;
    currentAddressInput: Locator;
    stateDropdown: Locator;
    cityDropdown: Locator;
    submitButton: Locator;
    modalContent: Locator;
    modalTitle: Locator;

    constructor(page: Page) {
        this.page = page;
        this.firstNameInput = page.getByRole("textbox", { name: "First Name" });
        this.lastNameInput = page.getByRole("textbox", { name: "Last Name" });
        this.emailInput = page.getByPlaceholder("name@example.com");
        this.mobileInput = page.getByPlaceholder("Mobile Number");
        this.dateOfBirthInput = page.locator("#dateOfBirthInput");
        this.subjectsInput = page.locator("#subjectsInput");
        this.uploadPictureInput = page.locator("#uploadPicture");
        this.currentAddressInput = page.getByPlaceholder("Current Address");
        this.stateDropdown = page.locator("#state");
        this.cityDropdown = page.locator("#city");
        this.submitButton = page.getByRole("button", { name: "Submit" });
        this.modalContent = page.locator(".modal-content");
        this.modalTitle = page.locator("#example-modal-sizes-title-lg");
    }

    async launchUrl(url: string) {
        await this.page.goto(url);
    }

    async enterDetails(firstName: string, lastName: string, email: string) {
        await expect(this.firstNameInput).toBeVisible();
        await this.firstNameInput.fill(firstName);

        await expect(this.lastNameInput).toBeVisible();
        await this.lastNameInput.fill(lastName);

        await expect(this.emailInput).toBeVisible();
        await this.emailInput.fill(email);
    }

    async selectGender(gender: string) {
        const genderLoc = this.page.getByText(gender, { exact: true });
        await expect(genderLoc).toBeVisible();
        await genderLoc.click();
    }

    async enterPhoneNumber(mobile: string) {
        await expect(this.mobileInput).toBeVisible();
        await this.mobileInput.fill(mobile);
    }

    async enterDateOfBirth(dateOfBirth: string) {
        await this.dateOfBirthInput.fill(dateOfBirth);
        await this.page.keyboard.press("Enter");
    }

    async selectSubjects(subjects: string[]) {
        for (const subject of subjects) {
            await expect(this.subjectsInput).toBeVisible();
            await this.subjectsInput.fill(subject);
            await this.page.keyboard.press("Enter");
        }
    }

    //   async selectHobby(hobbies: string) {
    //     const hobbyBox = this.page.getByRole("checkbox", { name: hobbies });
    //     await expect(hobbyBox).toBeVisible();
    //     await hobbyBox.click();
    //   }

    async selectHobbies(hobbies: string[]) {
        for (const hobby of hobbies) {
            const hobbyBox = this.page.getByRole("checkbox", { name: `${hobby}` });
            await expect(hobbyBox).toBeVisible();
            await hobbyBox.click();
        }
    }

    async uploadProfilePicture(picture: string) {
        await this.uploadPictureInput.setInputFiles(picture);
        await expect(this.uploadPictureInput).toHaveValue(/mytextfile\.txt$/);
    }

    async enterCurrentAddress(currentAddress: string) {
        await this.currentAddressInput.fill(currentAddress);
    }

    async selectState(state: string) {
        await this.stateDropdown.click();
        await this.page.getByText(state, { exact: true }).click();
    }

    async selectCity(city: string) {
        await this.cityDropdown.click();
        await this.page.getByText(city, { exact: true }).click();
    }

    async submitAndValidate() {
        await expect(this.submitButton).toBeVisible();
        await this.submitButton.click();

        await expect(this.modalContent).toBeVisible();
        await expect(this.modalTitle).toContainText("Thanks for submitting the form");
    }
}

export default RegistrationPage2;
```
```typescript
import { test } from "@playwright/test";
import data from "../testdata/studentData2.json";
import RegistrationPage2 from "../pages/registrationPage2";

test.use({
  headless: false,
  launchOptions: {
    slowMo: 1000,
  },
});

test(`Student Registration - ${data.firstName} ${data.lastName}`, async ({ page }) => {
  const regPage = new RegistrationPage2(page);

  await regPage.launchUrl(data.url);
  await regPage.enterDetails(data.firstName, data.lastName, data.email);
  await regPage.selectGender(data.gender);
  await regPage.enterPhoneNumber(data.mobile);
  await regPage.enterDateOfBirth(data.dateOfBirth);
  await regPage.selectSubjects(data.subjects);
  await regPage.selectHobbies(data.hobbies);
  await regPage.uploadProfilePicture(data.picture);
  await regPage.enterCurrentAddress(data.currentAddress);
  await regPage.selectState(data.state);
  await regPage.selectCity(data.city);
  await regPage.submitAndValidate();
});
```
## Hooks
- Special functions that executes automatically.
- Its provided by test runner.
- It hels use to write and perform Teardown and Setup action around  testcase.
- Setup Code- launching url/Connect to DB/Login/add cookies.
- TearDown Code- close context/close DB Connectivity/Close Page/Logout/Clear Cookies...
- Differrent Hooks are :beforeall,afterall,beforeeach,aftereach

### beforeall






# Playwright Hooks

## 1. What are Hooks in Playwright?

Hooks are special functions provided by Playwright Test that allow us to execute code at specific stages of test execution.

They help us perform common setup and cleanup operations without repeating the same code in every test case.

For example:

- Opening a browser page before executing tests.
- Logging in before running test cases.
- Initializing test data.
- Closing resources after test execution.
- Taking screenshots after test failures.

### Why do we use Hooks?

1. To avoid code duplication.
2. To perform common setup and teardown operations.
3. To maintain clean and reusable test scripts.
4. To manage test execution efficiently.
5. To execute specific logic before or after tests.

---

## 2. Types of Hooks in Playwright

Playwright provides four main hooks:

| Hook                | Purpose                                                          |
| ------------------- | ---------------------------------------------------------------- |
| `test.beforeAll()`  | Executes once before all tests in a describe block or test file. |
| `test.beforeEach()` | Executes before every test case.                                 |
| `test.afterEach()`  | Executes after every test case.                                  |
| `test.afterAll()`   | Executes once after all tests in a describe block or test file.  |

---

## 3. beforeAll() Hook
`test.beforeAll()` executes only once before all test cases in its scope.
```typescript
test.beforeAll(async () => {
    // Code to execute before all tests
});
```

### Example
```typescript
import { test, expect } from '@playwright/test';

test.beforeAll(async () => {
    console.log('Executing beforeAll hook');
});

test('Test Case 1', async ({ page }) => {
    console.log('Executing Test Case 1');
});

test('Test Case 2', async ({ page }) => {
    console.log('Executing Test Case 2');
});

test('Test Case 3', async ({ page }) => {
    console.log('Executing Test Case 3');
});
```

### Output
```
Executing beforeAll hook
Executing Test Case 1
Executing Test Case 2
Executing Test Case 3
```

### Important Points

- Executes only once per worker for its scope.
- Runs before the test cases start.
- Commonly used for shared setup operations.
- Can be used to create test data or initialize resources.
- If a `beforeAll` hook fails, the tests in its scope will not run normally.

**Note:** By default, Playwright runs tests in parallel across workers. Therefore, `beforeAll` may execute separately in different workers.

---
## 4. beforeEach() Hook
`test.beforeEach()` executes before every individual test case.
```typescript
test.beforeEach(async ({ page }) => {
    // Code to execute before each test
});
```
### Example

```typescript
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    console.log('Before Each Hook Executed');
});

test('Login Test', async ({ page }) => {
    await page.locator('#user-name').fill('standard_user');
});

test('Password Test', async ({ page }) => {
    await page.locator('#password').fill('secret_sauce');
});

test('Button Test', async ({ page }) => {
    await expect(page.locator('#login-button')).toBeVisible();
});
```

### Important Points

- Executes before every test.
- Commonly used for navigation and test initialization.
- Each test receives its own isolated `page` fixture by default.
- Useful when multiple tests require the same starting condition.

## 5. afterEach() Hook

`test.afterEach()` executes after every individual test case, whether the test passes or fails.

```typescript
test.afterEach(async ({ page }) => {
    // Code to execute after each test
});
```

### Example

```typescript
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
});

test('Login Test', async ({ page }) => {
    await page.locator('#user-name').fill('standard_user');
});

test.afterEach(async ({ page }) => {
    console.log('Test execution completed');
});
```

### Important Points

- Executes after every test.
- Useful for cleanup operations.
- Can be used to capture screenshots or logs.
- Runs after test execution, including when a test fails.
- Playwright automatically cleans up test-scoped fixtures.

## 6. afterAll() Hook

`test.afterAll()` executes only once after all tests in its scope have completed.

```typescript
test.afterAll(async () => {
    // Code to execute after all tests
});
```

### Example

```typescript
import { test, expect } from '@playwright/test';

test.beforeAll(async () => {
    console.log('Before All Hook');
});

test('Test Case 1', async ({ page }) => {
    console.log('Test Case 1');
});

test('Test Case 2', async ({ page }) => {
    console.log('Test Case 2');
});

test.afterAll(async () => {
    console.log('After All Hook');
});
```

### Output

```
Before All Hook
Test Case 1
Test Case 2
After All Hook
```

### Important Points

- Executes only once per worker for its scope.
- Runs after all tests in its scope.
- Useful for cleanup of shared resources.
- Commonly used to close shared connections or remove test data.


## 7. Complete Example of All Four Hooks

```typescript
import { test, expect } from '@playwright/test';

test.beforeAll(async () => {
    console.log('1. Before All Hook');
});

test.beforeEach(async ({ page }) => {
    console.log('2. Before Each Hook');
    await page.goto('https://www.saucedemo.com/');
});

test('Test Case 1', async ({ page }) => {
    console.log('3. Test Case 1');
    await expect(page.locator('#login-button')).toBeVisible();
});

test('Test Case 2', async ({ page }) => {
    console.log('3. Test Case 2');
    await expect(page.locator('#user-name')).toBeVisible();
});

test.afterEach(async () => {
    console.log('4. After Each Hook');
});

test.afterAll(async () => {
    console.log('5. After All Hook');
});
```

### Expected Execution Flow

```
          beforeAll()
               |
       -----------------
       |               |
   beforeEach()    beforeEach()
       |               |
    Test 1          Test 2
       |               |
   afterEach()     afterEach()
       |               |
       -----------------
               |
           afterAll()
```

## 8. Hooks Inside test.describe()

We can also define hooks inside a `test.describe()` block.

These hooks apply only to the tests inside that particular describe block.

### Example

```typescript
import { test, expect } from '@playwright/test';

test.describe('Login Module', () => {

    test.beforeAll(async () => {
        console.log('Login Module Before All');
    });

    test.beforeEach(async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        console.log('Login Module Before Each');
    });

    test('Valid Login', async ({ page }) => {
        console.log('Valid Login Test');
    });

    test('Invalid Login', async ({ page }) => {
        console.log('Invalid Login Test');
    });

    test.afterEach(async () => {
        console.log('Login Module After Each');
    });

    test.afterAll(async () => {
        console.log('Login Module After All');
    });

});
```

### Why use describe-level hooks?

- To organize tests module-wise.
- To apply setup only to a particular group of tests.
- To avoid executing unnecessary hooks for unrelated tests.


## 9. Difference Between Global Hooks and Describe-Level Hooks

| Global Hooks                        | Describe-Level Hooks                       |
| ----------------------------------- | ------------------------------------------ |
| Declared outside `test.describe()`. | Declared inside `test.describe()`.         |
| Apply to tests in the file.         | Apply to tests inside that describe block. |
| Useful for common file-level setup. | Useful for module-specific setup.          |

**Important:** A hook declared outside a describe block is not automatically a project-wide hook. It applies to the relevant test file.

---

## 10. Multiple Hooks in Playwright

We can define multiple hooks of the same type.

Example:

```typescript
import { test } from '@playwright/test';

test.beforeEach(async () => {
    console.log('Before Each Hook 1');
});

test.beforeEach(async () => {
    console.log('Before Each Hook 2');
});

test('Test Case 1', async () => {
    console.log('Test Execution');
});

test.afterEach(async () => {
    console.log('After Each Hook 1');
});

test.afterEach(async () => {
    console.log('After Each Hook 2');
});
```

### Execution Order

```
Before Each Hook 1
Before Each Hook 2
Test Execution
After Each Hook 1
After Each Hook 2
```
Generally:

- Multiple `beforeAll` and `beforeEach` hooks execute in registration order.
- Multiple `afterEach` and `afterAll` hooks execute in reverse registration order.

## 11. Hooks Execution Order in Nested Describe Blocks

When we use nested `test.describe()` blocks, hooks execute according to their scope.

```typescript
import { test } from '@playwright/test';

test.beforeEach(async () => {
    console.log('Outside BeforeEach');
});

test.describe('Parent Suite', () => {

    test.beforeEach(async () => {
        console.log('Parent BeforeEach');
    });

    test.describe('Child Suite', () => {

        test.beforeEach(async () => {
            console.log('Child BeforeEach');
        });

        test('Test Case', async () => {
            console.log('Test Execution');
        });

        test.afterEach(async () => {
            console.log('Child AfterEach');
        });

    });

    test.afterEach(async () => {
        console.log('Parent AfterEach');
    });

});

test.afterEach(async () => {
    console.log('Outside AfterEach');
});
```

### Execution Order

```
Outside BeforeEach
Parent BeforeEach
Child BeforeEach
Test Execution
Child AfterEach
Parent AfterEach
Outside AfterEach
```

**Remember:**

- Before hooks execute from outer scope to inner scope.
- After hooks execute from inner scope to outer scope.

---

## 12. Difference Between Hooks and Fixtures

| Hooks                                      | Fixtures                                                          |
| ------------------------------------------ | ----------------------------------------------------------------- |
| Used for setup and teardown operations.    | Used to provide reusable test dependencies.                       |
| Examples: beforeEach, afterEach.           | Examples: page, browser, context.                                 |
| Execute at specific test lifecycle stages. | Are set up when requested and torn down according to their scope. |
| Can perform common initialization.         | Can encapsulate setup, functionality and cleanup.                 |

Example of a fixture:

```typescript
test('My Test', async ({ page }) => {
    await page.goto('https://example.com');
});
```

Here, `page` is a built-in Playwright fixture.

---

## 13. Important Interview Questions

### Q1. How many main hooks are available in Playwright?

There are four main hooks:

1. beforeAll()
2. beforeEach()
3. afterEach()
4. afterAll()

### Q2. What is the difference between beforeAll and beforeEach?

- beforeAll executes once per worker for its scope.
- beforeEach executes before every test.

### Q3. What is the difference between afterAll and afterEach?

- afterAll executes once per worker for its scope.
- afterEach executes after every test.

### Q4. Can we use page fixture inside beforeAll?

No. The built-in `page` fixture is test-scoped and cannot be used directly inside `beforeAll`.

If we need a browser page in `beforeAll`, we can create a browser context and page manually using the worker-scoped `browser` fixture.

Example:

```typescript
test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://example.com');

    // Perform shared setup if required.
});
```

Remember to close the context in `afterAll`.

### Q5. Does afterEach execute if a test fails?

Yes. Playwright executes the afterEach hook as part of test teardown, including when a test fails.

### Q6. Can we write hooks inside describe blocks?

Yes. Hooks can be declared inside `test.describe()` blocks to apply them to specific groups of tests.

### Q7. Can we use multiple beforeEach hooks?

Yes. Multiple hooks of the same type are supported.

### Q8. Can we skip a test inside beforeEach?

Yes.

```typescript
test.beforeEach(async ({ page }) => {
    test.skip(true, 'Skipping this test');
});
```

The test is skipped when this condition is reached.

### Q9. What happens if beforeEach fails?

The test body does not execute normally. Playwright reports the failure and proceeds with teardown.

### Q10. Are hooks executed in parallel?

Hooks for a particular test run as part of that test's lifecycle. Different test workers can execute tests and their hooks in parallel.

---

## 14. Best Practices

1. Use `beforeEach()` for common test initialization.
2. Use `afterEach()` for test-specific cleanup.
3. Use `beforeAll()` for expensive shared setup.
4. Use `afterAll()` for shared resource cleanup.
5. Avoid placing too much logic inside hooks.
6. Prefer fixtures when you need reusable setup and teardown with clear dependencies.
7. Keep tests independent of one another.
8. Do not depend on a particular test execution order.
9. Avoid using shared mutable state across parallel tests.
10. Use `test.describe()` to organize module-specific hooks.

---

## 15. Quick Revision Table

| Hook       | When does it execute?                       | Common Use                 |
| ---------- | ------------------------------------------- | -------------------------- |
| beforeAll  | Once per worker for its scope, before tests | Shared setup               |
| beforeEach | Before every test                           | Navigation, initialization |
| afterEach  | After every test                            | Cleanup, screenshots, logs |
| afterAll   | Once per worker for its scope, after tests  | Resource cleanup           |

## Screenshot
- Manually
- Automatically

```typescript
 /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
//  /* use: {
//     testIdAttribute: 'data-test',
//     /* Base URL to use in actions like `await page.goto('')`. */
//     // baseURL: 'http://localhost:3000',
//     // actionTimeout:30000,
//     screenshot: 'only-on-failure',
//     video: 'retain-on-failure',
//     /* Base URL to use in actions like await page.goto('/'). */
//     // baseURL: 'http://localhost:3000',

//     /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
//     trace: 'retain-on-failure',
//   },

import { expect, Locator, test } from "@playwright/test"
test("demowebshop-screenshot", async ({ page }) => {

    await page.goto("https://demowebshop.tricentis.com/")

    let timestamp = Date.now()
    await page.screenshot({ path: 'screenshot/demo' + timestamp + '.png', fullPage: true })

    let logo = page.getByAltText("Tricentis Demo Web Shop")
    await logo.screenshot({ path: 'screenshot/logo' + timestamp + '.png' })

})

test.only("screenshotByconfig", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/")
    await page.locator("#user-name").fill("standard_user1")
    await page.locator("[name='password']").fill("secret_sauce")
    await page.locator(".submit-button").click()
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
})
```
Playwright supports two ways to capture screenshots during test execution:
1. **Manual Screenshot**
2. **Automatic Screenshot**

## 1. Manual Screenshot
A manual screenshot is captured explicitly by calling the `screenshot()` method in the test script.
```typescript
import { test, expect } from '@playwright/test';

test('Capture screenshot manually', async ({ page }) => {
  await page.goto('https://example.com');

  // Capture screenshot
  await page.screenshot({
    path: 'screenshots/homepage.png',
    fullPage: true
  });
});
```

### Screenshot Options

| Option | Description |
|---|---|
| `path` | Location where the screenshot is saved |
| `fullPage` | Captures the entire scrollable page |
| `type` | Screenshot format: png or jpeg |
| `quality` | Image quality (JPEG only) |
| `timeout` | Maximum time allowed for screenshot |
| `animations` | Controls CSS animations |

### Capture a Specific Element

```typescript
test('Capture element screenshot', async ({ page }) => {
  await page.goto('https://example.com');

  const element = page.locator('h1');

  await element.screenshot({
    path: 'screenshots/heading.png'
  });
});
```

### Capture Screenshot with Timestamp

```typescript
test('Screenshot with timestamp', async ({ page }) => {
  await page.goto('https://example.com');

  const timestamp = new Date()
    .toISOString()
    .replace(/[:.]/g, '-');

  await page.screenshot({
    path: `screenshots/homepage-${timestamp}.png`,
    fullPage: true
  });
});
```
## 2. Automatic Screenshot

Playwright can automatically capture screenshots when a test fails or at other configured points during test execution.
This can be configured in `playwright.config.ts`.

### Configure Automatic Screenshots

```typescript
import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    screenshot: 'only-on-failure'
  }
});
```
### Screenshot Configuration Options

| Option | Description |
|---|---|
| `off` | Disables automatic screenshots |
| `on` | Captures screenshots for every test |
| `only-on-failure` | Captures screenshots only when a test fails |

### Complete Configuration Example

```typescript
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  use: {
    browserName: 'chromium',
    headless: true,
    screenshot: 'only-on-failure'
  },

  reporter: [
    ['html']
  ]
});
```

When a test fails, Playwright captures a screenshot and attaches it to the test result.

## 3. Manual vs Automatic Screenshot

| Feature | Manual | Automatic |
|---|---|---|
| Implementation | `page.screenshot()` | Playwright configuration |
| Trigger | Explicitly called in test | Based on configuration |
| On test failure | Only if implemented | Yes, with `only-on-failure` |
| On every test | Only if called | Yes, with `on` |
| Custom filename | Yes | Managed by Playwright |
| Full-page screenshot | Yes | Not directly configurable through this option |
| Best use | Specific checkpoints | Debugging failed tests |

## 4. Best Practices

1. Use manual screenshots when you need to capture a particular page, element, or test checkpoint.
2. Use `only-on-failure` for automatic screenshots to help debug failed tests.
3. Use `fullPage: true` when you need the entire page.
4. Use meaningful screenshot filenames.
5. Store screenshots in a dedicated folder.
6. Use Playwright HTML reports to inspect failure screenshots.
7. Avoid capturing unnecessary screenshots because they consume storage.

**Conclusion:** Manual screenshots provide control over when and what to capture, while automatic screenshots help identify and debug failures without writing screenshot commands inside every test.

## Vedio- I ahve tp add note.
## Trace viewer- Yet to add notes.

## Report
- For reports we are configuring Playwright.We dont write any Program
- html,json and junit reports
<!-- /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [['html', { open: 'always' }],
    ['junit', { outputFile: 'report/junitreport.xml' }],
    ['json', { outputFile: 'report/jsonreport.json' }],
 ], -->
### Allure Report
- install the allure report
npm install -D allure-playwright

- configure the allure in playwright.config.ts
reporter: [['html', { open: 'always' }],
    ['allure-playwright'],
],

allure result will be in json format
npm install -g allure-commandline

- to generate:
allure generate ./allure-results --clean -o allure-report

- open it
allure open allure-report

- Playwright configuration
<!-- /* Reporter to use. See https://playwright.dev/docs/test-reporters */
reporter: [['html', { open: 'always' }],
  ['allure-playwright'],
  // ['junit',{outputFile:'report/junitreport.xml'}],
  // ['json',{outputFile:'report/jsonreport.json'}],
], -->

## Secrets

### Read username and password from env file
```typescript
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

})

```
<!-- In .env file
URL=https://www.saucedemo.com/
USERNAME=standard_user
PASSWORD=secret_sauce -->








