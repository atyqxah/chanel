// Page Object Model for Booking page
export class BookingPage {
  constructor(page) {
    this.page = page;
    this.backButton = page.locator('button:has-text("BACK")');
    this.phoneNumberInput = page.locator('spinbutton, input[type="tel"], input[placeholder*="phone"], input[name*="phone"]');
    this.countryCode = page.locator('textbox:has-text("+60(MY)"), input[disabled], .country-code, [class*="country"], [data-testid*="country"]');
    this.confirmButton = page.locator('button:has-text("CONFIRM")');
    this.errorMessage = page.locator('text=Invalid, .error, .alert-danger, [class*="error"]');
    this.unsuccessfulPopup = page.locator('h3:has-text("Unsuccessful"), .unsuccessful, .error-popup, [class*="unsuccessful"]');
    this.closeButton = page.locator('button:has-text("Close"), button:has-text("CLOSE")');
  }

  async clickBack() {
    await this.backButton.click();
  }

  async fillPhoneNumber(phoneNumber) {
    await this.phoneNumberInput.fill(phoneNumber);
  }

  async clickConfirm() {
    await this.confirmButton.click();
  }

  async clickClose() {
    await this.closeButton.click();
  }

  async isCountryCodeDisplayed() {
    return await this.countryCode.isVisible();
  }

  async isErrorMessageVisible() {
    return await this.errorMessage.isVisible();
  }

  async isUnsuccessfulPopupVisible() {
    return await this.unsuccessfulPopup.isVisible();
  }

  async searchUser(phoneNumber) {
    await this.fillPhoneNumber(phoneNumber);
    await this.clickConfirm();
  }
}