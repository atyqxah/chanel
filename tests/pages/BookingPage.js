// Page Object Model for Booking page
export class BookingPage {
  constructor(page) {
    this.page = page;
    this.backButton = page.locator('button[aria-label*="back"], .back-arrow, [data-testid="back"]');
    this.phoneNumberInput = page.locator('input[type="tel"], input[placeholder*="phone"], input[name*="phone"]');
    this.countryCode = page.locator('.country-code, [class*="country"], [data-testid*="country"]');
    this.confirmButton = page.locator('button:has-text("CONFIRM")');
    this.errorMessage = page.locator('.error, .alert-danger, [class*="error"]');
    this.unsuccessfulPopup = page.locator('.unsuccessful, .error-popup, [class*="unsuccessful"]');
    this.closeButton = page.locator('button:has-text("CLOSE")');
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