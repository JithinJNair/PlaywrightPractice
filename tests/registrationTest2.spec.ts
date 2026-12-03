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