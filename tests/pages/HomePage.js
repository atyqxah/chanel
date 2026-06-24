// Page Object Model for Homepage
export class HomePage {
  constructor(page) {
    this.page = page;
    // Update locators to match actual navigation structure
    this.manageBookingButton = page.locator('a:has-text("MANAGE BOOKING")').first();
    this.viewScheduleButton = page.locator('a:has-text("VIEW SCHEDULE")').first();
    this.homeNavButton = page.locator('a:has-text("HOME")').first();
    this.scheduleNavButton = page.locator('a:has-text("SCHEDULE")').first();
    this.bookingNavButton = page.locator('a:has-text("BOOKING")').first();
    this.checkInNavButton = page.locator('a:has-text("CHECK-IN")').first();
    this.adminNavButton = page.locator('a:has-text("ADMIN")').first();
    this.profileIcon = page.locator('a:has-text("Profile"), img[alt="Profile"]').first();
    this.username = page.locator('text=Account:, h2:has-text("ADMIN"), .username, .user-name, [data-testid="username"]');
  }

  async clickManageBooking() {
    await this.manageBookingButton.click();
  }

  async clickViewSchedule() {
    await this.viewScheduleButton.click();
  }

  async clickHome() {
    await this.homeNavButton.click();
  }

  async clickSchedule() {
    await this.scheduleNavButton.click();
  }

  async clickBooking() {
    await this.bookingNavButton.click();
  }

  async clickCheckIn() {
    await this.checkInNavButton.click();
  }

  async clickAdmin() {
    await this.adminNavButton.click();
  }

  async clickProfile() {
    await this.profileIcon.click();
  }

  async isUsernameDisplayed() {
    return await this.username.isVisible();
  }

  async getUsernameText() {
    return await this.username.textContent();
  }

  async isCheckInButtonVisible() {
    return await this.checkInNavButton.isVisible();
  }

  async isAdminButtonVisible() {
    return await this.adminNavButton.isVisible();
  }
}