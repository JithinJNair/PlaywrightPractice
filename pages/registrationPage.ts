import { Page, Locator, expect } from "@playwright/test";

class RegistrationPage {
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

  async submitStudentForm(
    url: string,
    firstName: string,
    lastName: string,
    email: string,
    gender: string,
    mobile: string,
    dateOfBirth: string,
    subjects: string[],
    hobbies: string,
    picture: string,
    currentAddress: string,
    state: string,
    city: string
  ) {
    await this.page.goto(url);

    await expect(this.firstNameInput).toBeVisible();
    await this.firstNameInput.fill(firstName);

    await expect(this.lastNameInput).toBeVisible();
    await this.lastNameInput.fill(lastName);

    await expect(this.emailInput).toBeVisible();
    await this.emailInput.fill(email);

    const genderLoc = this.page.getByText(gender, { exact: true });
    await expect(genderLoc).toBeVisible();
    await genderLoc.click();

    await expect(this.mobileInput).toBeVisible();
    await this.mobileInput.fill(mobile);

    await this.dateOfBirthInput.fill(dateOfBirth);
    await this.page.keyboard.press("Enter");

    for (const subject of subjects) {
      await expect(this.subjectsInput).toBeVisible();
      await this.subjectsInput.fill(subject);
      await this.page.keyboard.press("Enter");
    }

    const hobbyBox = this.page.getByRole("checkbox", { name: hobbies });
    await expect(hobbyBox).toBeVisible();
    await hobbyBox.click();

    await this.uploadPictureInput.setInputFiles(picture);
    await expect(this.uploadPictureInput).toHaveValue(/mytextfile\.txt$/);

    await this.currentAddressInput.fill(currentAddress);

    await this.stateDropdown.click();
    await this.page.getByText(state, { exact: true }).click();

    await this.cityDropdown.click();
    await this.page.getByText(city, { exact: true }).click();

    await expect(this.submitButton).toBeVisible();
    await this.submitButton.click();

    await expect(this.modalContent).toBeVisible();
    await expect(this.modalTitle).toContainText("Thanks for submitting the form");
  }
}

export default RegistrationPage;