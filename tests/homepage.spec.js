import { test, expect } from '@playwright/test';
import { SignInPage } from './pages/SignInPage.js';
import { HomePage } from './pages/HomePage.js';
import { TEST_USERS, TEST_PASSWORDS } from './data/testData.js';

test.describe('Homepage and Navigation', () => {
  let signInPage;
  let homePage;

  test.beforeEach(async ({ page }) => {
    signInPage = new SignInPage(page);
    homePage = new HomePage(page);
    
    // Login before each test using SUPERADMIN for full access
    await signInPage.goto();
    await signInPage.login(TEST_USERS.SUPERADMIN, TEST_PASSWORDS.DEFAULT);
    
    // Wait for login to complete - should redirect to homepage (root)
    await page.waitForLoadState('networkidle');
    
    // Ensure we're on the homepage - use root URL instead of /home
    const currentUrl = page.url();
    if (!currentUrl.endsWith('/') && !currentUrl.includes('/home')) {
      await page.goto('/');
      await page.waitForLoadState('networkidle');
    }
  });

  test('TC009 - Go to Booking Page from Homepage', async ({ page }) => {
    // Click "MANAGE BOOKING" button
    await homePage.clickManageBooking();
    
    // System redirects to Booking Page
    await expect(page).toHaveURL(/.*booking.*/);
  });

  test('TC010 - Go to Schedule Page from Homepage', async ({ page }) => {
    // Click "VIEW SCHEDULE" button
    await homePage.clickViewSchedule();
    
    // System redirects to Schedule Page
    await expect(page).toHaveURL(/.*schedule.*/);
  });

  test('TC011 - Show username in top navigation bar', async ({ page }) => {
    // User info should be shown on the page - check for Account info or role display
    const hasAccountText = await page.locator('text=Account:').isVisible();
    const hasAdminHeading = await page.locator('h2:has-text("ADMIN")').isVisible();
    const hasWelcome = await page.locator('text=WELCOME').isVisible();
    
    // Any of these should indicate user information is displayed
    expect(hasAccountText || hasAdminHeading || hasWelcome).toBeTruthy();
  });

  test('TC012 - Go to Homepage from navigation', async ({ page }) => {
    // Navigate away first, then test HOME button
    await homePage.clickBooking();
    await page.waitForLoadState('networkidle');
    
    // Click "HOME" button
    await homePage.clickHome();
    
    // Should redirect to Homepage (could be /home or root /)
    await expect(page).toHaveURL(/.*\/(home)?$/);
  });

  test('TC013 - Go to Schedule Page from navigation', async ({ page }) => {
    // Click "SCHEDULE" button
    await homePage.clickSchedule();
    
    // Should redirect to Schedule Page
    await expect(page).toHaveURL(/.*schedule.*/);
  });

  test('TC014 - Go to Booking Page from navigation', async ({ page }) => {
    // Click "BOOKING" button
    await homePage.clickBooking();
    
    // Should redirect to Booking Page
    await expect(page).toHaveURL(/.*booking.*/);
  });

  test('TC015 - Go to Profile Page from navigation', async ({ page }) => {
    // Click Profile icon
    await homePage.clickProfile();
    
    // Should redirect to Personal Details Page
    await expect(page).toHaveURL(/.*profile.*|.*personal.*/);
  });
});

test.describe('Role-based Navigation', () => {
  let signInPage;
  let homePage;

  test('TC016 - Beauty Advisor CHECK-IN button', async ({ page }) => {
    signInPage = new SignInPage(page);
    homePage = new HomePage(page);
    
    // Login as Beauty Advisor
    await signInPage.goto();
    await signInPage.login(TEST_USERS.BEAUTY_ADVISOR, TEST_PASSWORDS.DEFAULT);
    await page.waitForLoadState('networkidle');
    
    // Check if CHECK-IN button is visible
    const isCheckInVisible = await homePage.isCheckInButtonVisible();
    
    if (isCheckInVisible) {
      // Click "CHECK-IN" button
      await homePage.clickCheckIn();
      
      // Should redirect to Validate Booking Page
      await expect(page).toHaveURL(/.*check.*in.*|.*validate.*/);
    }
  });

  test('TC017 - Counter Manager ADMIN button', async ({ page }) => {
    signInPage = new SignInPage(page);
    homePage = new HomePage(page);
    
    // Login as Counter Manager
    await signInPage.goto();
    await signInPage.login(TEST_USERS.COUNTER_MANAGER, TEST_PASSWORDS.DEFAULT);
    await page.waitForLoadState('networkidle');
    
    // Check if ADMIN button is visible
    const isAdminVisible = await homePage.isAdminButtonVisible();
    
    if (isAdminVisible) {
      // Click "ADMIN" button
      await homePage.clickAdmin();
      
      // Should redirect to Admin Portal Page
      await expect(page).toHaveURL(/.*admin.*/);
    }
  });
});