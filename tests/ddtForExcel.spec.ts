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

// for (let row = 2; row < totalrow; row++)
// {
//     test(`mutipledata with login${row}`, async ({ page }) => {
//         let book = new excel.Workbook()
//         await book.xlsx.readFile(path.join(__dirname, "../testdata/data.xlsx"))
//         let sheet = book.getWorksheet("multipledata")
//         let url = sheet!.getRow(row).getCell(1).toString()
//         let username = sheet!.getRow(row).getCell(2).toString()
//         let password = sheet!.getRow(row).getCell(3).toString()
//         await page.goto(url)
//         await page.locator("#user-name").fill(username)
//         await page.locator("#password").fill(password)
//         await page.locator("#login-button").click()
//         await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
//     })
// }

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

