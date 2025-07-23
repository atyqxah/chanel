// Page Object Model for Homepage
export class HomePage {
  constructor(page) {
    this.page = page;
    this.manageBookingButton = page.locator('button:has-text("MANAGE BOOKING"), a:has-text("MANAGE BOOKING")');
    this.viewScheduleButton = page.locator('button:has-text("VIEW SCHEDULE"), a:has-text("VIEW SCHEDULE")');
    this.homeNavButton = page.locator('nav a:has-text("HOME"), button:has-text("HOME")');
    this.scheduleNavButton = page.locator('nav a:has-text("SCHEDULE"), button:has-text("SCHEDULE")');
    this.bookingNavButton = page.locator('nav a:has-text("BOOKING"), button:has-text("BOOKING")');
    this.checkInNavButton = page.locator('nav a:has-text("CHECK-IN"), button:has-text("CHECK-IN")');
    this.adminNavButton = page.locator('nav a:has-text("ADMIN"), button:has-text("ADMIN")');
    this.profileIcon = page.locator('.profile-icon, [data-testid="profile"], button[aria-label*="profile"]');
    this.username = page.locator('.username, .user-name, [data-testid="username"]');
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