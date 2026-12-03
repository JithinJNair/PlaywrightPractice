import { test } from "@playwright/test";
import data from "../testdata/studentData.json";
import RegistrationPage from "../pages/registrationPage";

test.use({
  headless: false,
  launchOptions: {
    slowMo: 1000,
  },
});

  test(`Student Registration - ${data.firstName} ${data.lastName}`, async ({ page }) => {
    const regPage = new RegistrationPage(page);

    await regPage.submitStudentForm(
      data.url,
      data.firstName,
      data.lastName,
      data.email,
      data.gender,
      data.mobile,
      data.dateOfBirth,
      data.subjects,
      data.hobbies,
      data.picture,
      data.currentAddress,
      data.state,
      data.city
    );
  });
