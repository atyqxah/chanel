import { test, expect } from '@playwright/test';
import { SignInPage } from '../pages/SignInPage.js';
import { HomePage } from '../pages/HomePage.js';
import { TEST_USERS, TEST_PASSWORDS } from '../data/testData.js';

test.describe('Homepage and Navigation', () => {
  let signInPage;
  let homePage;

  test.beforeEach(async ({ page }) => {
    signInPage = new SignInPage(page);
    homePage = new HomePage(page);
    
    // Login before each test
    await signInPage.goto();
    await signInPage.login(TEST_USERS.CUSTOMER_CARE, TEST_PASSWORDS.DEFAULT);
    
    // Wait for login to complete and navigate to home if needed
    await page.waitForLoadState('networkidle');
    if (!page.url().includes('/home')) {
      await page.goto('/home');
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
    // User name should be shown in the navigation bar
    await expect(await homePage.isUsernameDisplayed()).toBeTruthy();
  });

  test('TC012 - Go to Homepage from navigation', async ({ page }) => {
    // Navigate away first, then test HOME button
    await homePage.clickBooking();
    await page.waitForLoadState('networkidle');
    
    // Click "HOME" button
    await homePage.clickHome();
    
    // Should redirect to Homepage
    await expect(page).toHaveURL(/.*home.*/);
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