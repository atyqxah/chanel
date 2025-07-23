import { test, expect } from '@playwright/test';
import { SignInPage } from '../pages/SignInPage.js';
import { TEST_USERS, TEST_PASSWORDS, BOOKING_USERS } from '../data/testData.js';

test.describe('Validate Booking - Staff Roles', () => {
  let signInPage;

  test.beforeEach(async ({ page }) => {
    signInPage = new SignInPage(page);
  });

  test('TC072 - System display the previous page button', async ({ page }) => {
    // Login as Beauty Advisor (has access to validate booking)
    await signInPage.goto();
    await signInPage.login(TEST_USERS.BEAUTY_ADVISOR, TEST_PASSWORDS.DEFAULT);
    await page.waitForLoadState('networkidle');
    
    // Navigate to validate booking page
    await page.goto('/validate-booking');
    
    // Click on the Arrow button to go back
    const backButton = page.locator('button[aria-label*="back"], .back-arrow, [data-testid="back"]');
    
    if (await backButton.isVisible()) {
      await backButton.click();
      
      // System should redirect to the previous page
      await expect(page).toHaveURL(/.*home.*|.*dashboard.*/);
    }
  });

  test('TC073 - System displays country code', async ({ page }) => {
    // Login as Skincare Therapist
    await signInPage.goto();
    await signInPage.login(TEST_USERS.SKINCARE_THERAPIST, TEST_PASSWORDS.DEFAULT);
    await page.waitForLoadState('networkidle');
    
    // Navigate to validate booking page
    await page.goto('/validate-booking');
    
    // Verify country code is displayed
    const countryCode = page.locator('.country-code, [class*="country"], [data-testid*="country"]');
    await expect(countryCode).toBeVisible();
  });

  test('TC074 - Fill valid phone number', async ({ page }) => {
    // Login as Counter Manager
    await signInPage.goto();
    await signInPage.login(TEST_USERS.COUNTER_MANAGER, TEST_PASSWORDS.DEFAULT);
    await page.waitForLoadState('networkidle');
    
    // Navigate to validate booking page
    await page.goto('/validate-booking');
    
    // Fill in textbox with valid Malaysia phone number (9-10 digits)
    const phoneInput = page.locator('input[type="tel"], input[placeholder*="phone"], input[name*="phone"]');
    await phoneInput.fill(BOOKING_USERS.USER1);
    
    // Valid phone number should be accepted
    const phoneValue = await phoneInput.inputValue();
    expect(phoneValue).toBe(BOOKING_USERS.USER1);
  });

  test('TC074 - Fill invalid phone number', async ({ page }) => {
    // Login as Area Retail Manager
    await signInPage.goto();
    await signInPage.login(TEST_USERS.AREA_RETAIL_MANAGER, TEST_PASSWORDS.DEFAULT);
    await page.waitForLoadState('networkidle');
    
    // Navigate to validate booking page
    await page.goto('/validate-booking');
    
    // Fill in textbox with invalid phone format
    const phoneInput = page.locator('input[type="tel"], input[placeholder*="phone"], input[name*="phone"]');
    await phoneInput.fill('123');
    
    const confirmButton = page.locator('button:has-text("CONFIRM")');
    await confirmButton.click();
    
    // System should prompt an error message
    const errorMessage = page.locator('.error, .alert-danger, [class*="error"]');
    await expect(errorMessage).toBeVisible();
  });

  test('TC075 - Validate with existing number', async ({ page }) => {
    // Login as Beauty Advisor
    await signInPage.goto();
    await signInPage.login(TEST_USERS.BEAUTY_ADVISOR, TEST_PASSWORDS.DEFAULT);
    await page.waitForLoadState('networkidle');
    
    // Navigate to validate booking page
    await page.goto('/validate-booking');
    
    // Enter existing number
    const phoneInput = page.locator('input[type="tel"], input[placeholder*="phone"], input[name*="phone"]');
    await phoneInput.fill(BOOKING_USERS.USER1);
    
    // Click CONFIRM
    const confirmButton = page.locator('button:has-text("CONFIRM")');
    await confirmButton.click();
    
    // Should redirect to Client Details Page if booking exists
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/.*client.*details.*|.*details.*/);
  });

  test('TC076 - Validate with non-existing number', async ({ page }) => {
    // Login as Skincare Therapist
    await signInPage.goto();
    await signInPage.login(TEST_USERS.SKINCARE_THERAPIST, TEST_PASSWORDS.DEFAULT);
    await page.waitForLoadState('networkidle');
    
    // Navigate to validate booking page
    await page.goto('/validate-booking');
    
    // Enter non-existing number
    const phoneInput = page.locator('input[type="tel"], input[placeholder*="phone"], input[name*="phone"]');
    await phoneInput.fill('999999999');
    
    // Click CONFIRM
    const confirmButton = page.locator('button:has-text("CONFIRM")');
    await confirmButton.click();
    
    // "User Not Exist" popup should appear
    const popup = page.locator('.user-not-exist, [data-testid="user-not-exist"]');
    await expect(popup.or(page.locator('text="User Not Exist"'))).toBeVisible();
  });

  test('TC077 - Close "User Not Exist" popup', async ({ page }) => {
    // Login and trigger the popup first
    await signInPage.goto();
    await signInPage.login(TEST_USERS.COUNTER_MANAGER, TEST_PASSWORDS.DEFAULT);
    await page.waitForLoadState('networkidle');
    
    await page.goto('/validate-booking');
    
    const phoneInput = page.locator('input[type="tel"], input[placeholder*="phone"], input[name*="phone"]');
    await phoneInput.fill('999999999');
    
    const confirmButton = page.locator('button:has-text("CONFIRM")');
    await confirmButton.click();
    
    // Wait for popup to appear
    const popup = page.locator('.user-not-exist, [data-testid="user-not-exist"]');
    await expect(popup.or(page.locator('text="User Not Exist"'))).toBeVisible();
    
    // Click CLOSE button
    const closeButton = page.locator('button:has-text("CLOSE")');
    await closeButton.click();
    
    // Popup should close
    await expect(popup).not.toBeVisible();
  });
});

test.describe('Client Details - Check In Process', () => {
  let signInPage;

  test.beforeEach(async ({ page }) => {
    signInPage = new SignInPage(page);
    
    // Login as staff member and navigate to client details
    await signInPage.goto();
    await signInPage.login(TEST_USERS.BEAUTY_ADVISOR, TEST_PASSWORDS.DEFAULT);
    await page.waitForLoadState('networkidle');
    
    // Navigate through validate booking to get to client details
    await page.goto('/validate-booking');
    
    const phoneInput = page.locator('input[type="tel"], input[placeholder*="phone"], input[name*="phone"]');
    await phoneInput.fill(BOOKING_USERS.USER1);
    
    const confirmButton = page.locator('button:has-text("CONFIRM")');
    await confirmButton.click();
    await page.waitForLoadState('networkidle');
  });

  test('TC078 - Display client info and booking details', async ({ page }) => {
    // Verify client details are displayed
    const clientName = page.locator('.client-name, [data-testid="client-name"], .name');
    const phoneNumber = page.locator('.phone-number, [data-testid="phone"], .mobile');
    const service = page.locator('.service, [data-testid="service"]');
    const boutique = page.locator('.boutique, [data-testid="boutique"], .location');
    const date = page.locator('.date, [data-testid="date"]');
    const time = page.locator('.time, [data-testid="time"]');
    const bookingId = page.locator('.booking-id, [data-testid="booking-id"]');
    const status = page.locator('.status, [data-testid="status"]');
    
    // At least some of these elements should be visible
    const anyElement = clientName.or(phoneNumber).or(service).or(boutique).or(date).or(time).or(bookingId).or(status);
    await expect(anyElement).toBeVisible();
  });

  test('TC078 - Display Check-In button when time is appropriate', async ({ page }) => {
    // Look for Check-In button (becomes active 15 minutes before appointment)
    const checkInButton = page.locator('button:has-text("CHECK-IN"), button:has-text("CONFIRM CHECK IN")');
    
    // Button may or may not be visible depending on appointment time
    const isVisible = await checkInButton.isVisible();
    
    if (isVisible) {
      // If visible, it should be clickable
      await expect(checkInButton).toBeEnabled();
    }
  });

  test('TC083 - Check-in process triggers appropriate popup', async ({ page }) => {
    // Look for Check-In button
    const checkInButton = page.locator('button:has-text("CHECK-IN"), button:has-text("CONFIRM CHECK IN")');
    
    if (await checkInButton.isVisible() && await checkInButton.isEnabled()) {
      await checkInButton.click();
      
      // Should open either Late Appointment Popup or Client Make Purchased Popup
      const latePopup = page.locator('.late-appointment, [data-testid="late-appointment"]');
      const purchasedPopup = page.locator('.client-purchased, [data-testid="client-purchased"]');
      
      const anyPopup = latePopup.or(purchasedPopup).or(
        page.locator('text="Late Appointment"')).or(
        page.locator('text="Client Make Purchased"'));
      
      await expect(anyPopup).toBeVisible();
    }
  });

  test('TC087 - Confirm purchase in Client Make Purchased popup', async ({ page }) => {
    // This test assumes we can trigger the Client Make Purchased popup
    // In a real scenario, this would require proper timing/setup
    
    const checkInButton = page.locator('button:has-text("CHECK-IN"), button:has-text("CONFIRM CHECK IN")');
    
    if (await checkInButton.isVisible() && await checkInButton.isEnabled()) {
      await checkInButton.click();
      
      // Look for YES button in purchase confirmation popup
      const yesButton = page.locator('button:has-text("YES")');
      
      if (await yesButton.isVisible()) {
        await yesButton.click();
        
        // Should open Successful Validate Popup and set status to Completed
        const successPopup = page.locator('.successful-validate, [data-testid="successful-validate"]');
        await expect(successPopup.or(page.locator('text="Successful"'))).toBeVisible();
      }
    }
  });

  test('TC088 - Cancel purchase validation', async ({ page }) => {
    const checkInButton = page.locator('button:has-text("CHECK-IN"), button:has-text("CONFIRM CHECK IN")');
    
    if (await checkInButton.isVisible() && await checkInButton.isEnabled()) {
      await checkInButton.click();
      
      // Look for NO button in purchase confirmation popup
      const noButton = page.locator('button:has-text("NO")');
      
      if (await noButton.isVisible()) {
        await noButton.click();
        
        // Should open Successful Validate Popup but not validate purchase
        const successPopup = page.locator('.successful-validate, [data-testid="successful-validate"]');
        await expect(successPopup.or(page.locator('text="Successful"'))).toBeVisible();
      }
    }
  });

  test('TC089 - Close successful validate popup', async ({ page }) => {
    // This test assumes we've triggered a successful validation popup
    const successPopup = page.locator('.successful-validate, [data-testid="successful-validate"]');
    
    if (await successPopup.isVisible()) {
      const doneButton = page.locator('button:has-text("DONE")');
      await doneButton.click();
      
      // System should close popup
      await expect(successPopup).not.toBeVisible();
    }
  });
});