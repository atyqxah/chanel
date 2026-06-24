// Page Object Model for Sign In page
export class SignInPage {
  constructor(page) {
    this.page = page;
    this.phoneNumberInput = page.locator('input[type="tel"], input[placeholder*="phone"], input[name*="phone"], spinbutton');
    this.passwordInput = page.locator('input[type="password"], input[name*="password"], textbox:has-text("Password")');
    this.viewPasswordButton = page.locator('button[aria-label*="password"], button:has-text("👁"), button[data-testid*="password-toggle"], img[alt*="password"], img[title*="password"]');
    this.signInButton = page.locator('button:has-text("SIGN IN"), button[type="submit"]');
    this.countryCode = page.locator('text=+60(MY), text=+60, input:has-value("+60(MY)"), *:has-text("+60")');
    this.errorMessage = page.locator('text=Invalid phone number format, text=Invalid, p:has-text("Invalid"), .error, .alert-danger, [class*="error"], [data-testid*="error"]');
    this.successPopup = page.locator('.success, .alert-success, [class*="success"], h3:has-text("Success!")');
    this.unsuccessfulPopup = page.locator('h3:has-text("Unsuccessful"), heading:has-text("Unsuccessful"), .unsuccessful, .error-popup, [class*="unsuccessful"]');
    this.closeButton = page.locator('button:has-text("Close"), button:has-text("CLOSE")');
    this.doneButton = page.locator('button:has-text("Done"), button:has-text("DONE")');
  }

  async goto() {
    await this.page.goto('/auth/sign-in');
  }

  async fillPhoneNumber(phoneNumber) {
    await this.phoneNumberInput.fill(phoneNumber);
  }

  async fillPassword(password) {
    await this.passwordInput.fill(password);
  }

  async clickViewPassword() {
    await this.viewPasswordButton.click();
  }

  async clickSignIn() {
    await this.signInButton.click();
  }

  async clickClose() {
    await this.closeButton.click();
  }

  async clickDone() {
    await this.doneButton.click();
  }

  async isCountryCodeDisplayed() {
    return await this.countryCode.isVisible();
  }

  async isPasswordMasked() {
    const type = await this.passwordInput.getAttribute('type');
    return type === 'password';
  }

  async isErrorMessageVisible() {
    return await this.errorMessage.isVisible();
  }

  async isSuccessPopupVisible() {
    return await this.successPopup.isVisible();
  }

  async isUnsuccessfulPopupVisible() {
    return await this.unsuccessfulPopup.isVisible();
  }

  async login(phoneNumber, password) {
    await this.fillPhoneNumber(phoneNumber);
    await this.fillPassword(password);
    await this.clickSignIn();
  }
}