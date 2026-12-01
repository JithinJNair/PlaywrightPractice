import { expect, test } from "@playwright/test"
import studentData from  "../testdata/studentData.json"

test.use({
  headless: false,
  launchOptions: {
    slowMo: 1000,
  },
});

test("Test Student Registration Form", async({page})=>{

  // Read all data into variables
  let firstName = studentData.firstName;
  let lastName = studentData.lastName;
  let email = studentData.email;
  let gender = studentData.gender;
  let mobile = studentData.mobile;
  let dateOfBirth = studentData.dateOfBirth;
  let subjects = studentData.subjects;
  let hobby = studentData.hobbies;
  let picture = studentData.picture;
  let currentAddress = studentData.currentAddress;
  let state = studentData.state;
  let city = studentData.city;


  await page.goto("https://demoqa.com/automation-practice-form");
  
  // Name
  let fnameLoc = page.getByRole("textbox",{name: "First Name"});
  let lnameLoc = page.getByRole("textbox",{name: "Last Name"});
  await expect(fnameLoc).toBeVisible();
  await fnameLoc.fill(firstName);
  await expect(lnameLoc).toBeVisible();
  await lnameLoc.fill(lastName);
 
  //email ,gender and mobile
  let emailLoc = page.getByPlaceholder("name@example.com");
  let genderLoc = page.getByText(gender, { exact: true });;
  let mobileLoc = page.getByPlaceholder("Mobile Number");
  await expect(emailLoc).toBeVisible();
  await emailLoc.fill(email);
  await expect(genderLoc).toBeVisible();
  await genderLoc.click();
  await expect(mobileLoc).toBeVisible();
  await mobileLoc.fill(mobile);

  // dateOfBirth
  let calenderLoc = page.locator("#dateOfBirthInput");
  await calenderLoc.fill(dateOfBirth);

  // subject,hobbies
  let subjectInputLoc = page.locator("#subjectsInput");
  
  for (const subject of subjects) {
    await expect(subjectInputLoc).toBeVisible();
    await subjectInputLoc.fill(subject);
    await page.keyboard.press("Enter");
}

  const hobbyBox = page.getByRole("checkbox",{name: `${hobby}`});
  await expect(hobbyBox).toBeVisible();
  await hobbyBox.click();

// //upload picture
 await page.locator("#uploadPicture").setInputFiles(picture);

 //await page.locator("#uploadPicture").click()
 await expect(page.locator("#uploadPicture")).toHaveValue(/mytextfile\.txt$/);

 //Address
 let currentAddressLoc = page.getByPlaceholder("Current Address");
 await currentAddressLoc.fill(currentAddress);

 // Select State
let stateLoc = page.locator("#state");
await stateLoc.click();
await page.getByText(state, { exact: true }).click();

// Select City 
let cityLoc = page.locator("#city");
await cityLoc.click();
await page.getByText(city, { exact: true }).click();

// Submit 
let submitLoc = page.getByRole("button",{name: "Submit"});
await expect(submitLoc).toBeVisible();
await submitLoc.click();

//Validate Success
await expect(page.locator(".modal-content")).toBeVisible();
let titleLoc = page.locator("#example-modal-sizes-title-lg");
await expect(titleLoc).toContainText("Thanks for submitting the form");
await page.waitForTimeout(3000);


})