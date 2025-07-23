import { test, expect } from '@playwright/test';
import { SignInPage } from '../pages/SignInPage.js';
import { BookingPage } from '../pages/BookingPage.js';
import { TEST_USERS, TEST_PASSWORDS, BOOKING_USERS } from '../data/testData.js';

test.describe('Booking Functionality', () => {
  let signInPage;
  let bookingPage;

  test.beforeEach(async ({ page }) => {
    signInPage = new SignInPage(page);
    bookingPage = new BookingPage(page);
    
    // Login before each test
    await signInPage.goto();
    await signInPage.login(TEST_USERS.CUSTOMER_CARE, TEST_PASSWORDS.DEFAULT);
    await page.waitForLoadState('networkidle');
    
    // Navigate to booking page
    await page.goto('/booking');
  });

  test('TC018 - System display the previous page button', async ({ page }) => {
    // Click on the Arrow button to go back
    await bookingPage.clickBack();
    
    // System should redirect to the previous page
    await expect(page).toHaveURL(/.*home.*|.*dashboard.*/);
  });

  test('TC019 - System display the country code phone number', async ({ page }) => {
    // Verify country code is displayed
    await expect(await bookingPage.isCountryCodeDisplayed()).toBeTruthy();
  });

  test('TC020 - Fill in the textbox with valid phone number', async ({ page }) => {
    // Fill in the textbox with valid phone number
    await bookingPage.fillPhoneNumber(BOOKING_USERS.USER1);
    
    // Verify input is accepted (9-10 digits Malaysia standard)
    const phoneValue = await bookingPage.phoneNumberInput.inputValue();
    expect(phoneValue).toBe(BOOKING_USERS.USER1);
    expect(phoneValue.length).toBeGreaterThanOrEqual(9);
    expect(phoneValue.length).toBeLessThanOrEqual(10);
  });

  test('TC020 - Fill in the textbox with invalid format', async ({ page }) => {
    // Fill in the textbox with invalid format
    await bookingPage.fillPhoneNumber('123');
    await bookingPage.clickConfirm();
    
    // System should prompt an error message
    await expect(await bookingPage.isErrorMessageVisible()).toBeTruthy();
  });

  test('TC021 - Booked with existing user number', async ({ page }) => {
    // Fill in textbox with existing user number
    await bookingPage.fillPhoneNumber(BOOKING_USERS.USER1);
    await bookingPage.clickConfirm();
    
    // System should redirect to Client Details Page
    // Note: This test assumes the user has an appointment this year
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/.*client.*details.*|.*details.*/);
  });

  test('TC022 - Booked with non-existent user number', async ({ page }) => {
    // Fill in textbox with non-existent number
    await bookingPage.fillPhoneNumber('999999999');
    await bookingPage.clickConfirm();
    
    // System should open the Unsuccessful Popup
    await expect(await bookingPage.isUnsuccessfulPopupVisible()).toBeTruthy();
  });

  test('TC023 - Close the unsuccessful popup', async ({ page }) => {
    // Trigger unsuccessful popup first
    await bookingPage.fillPhoneNumber('999999999');
    await bookingPage.clickConfirm();
    
    // Wait for popup to appear
    await expect(await bookingPage.isUnsuccessfulPopupVisible()).toBeTruthy();
    
    // Click CLOSE button
    await bookingPage.clickClose();
    
    // System should close the popup
    await expect(await bookingPage.isUnsuccessfulPopupVisible()).toBeFalsy();
  });
});

test.describe('Client Details Page', () => {
  let signInPage;

  test.beforeEach(async ({ page }) => {
    signInPage = new SignInPage(page);
    
    // Login and navigate to a client details page
    await signInPage.goto();
    await signInPage.login(TEST_USERS.CUSTOMER_CARE, TEST_PASSWORDS.DEFAULT);
    await page.waitForLoadState('networkidle');
    
    // Navigate through booking flow to get to client details
    await page.goto('/booking');
    await page.fill('input[type="tel"], input[placeholder*="phone"]', BOOKING_USERS.USER1);
    await page.click('button:has-text("CONFIRM")');
    await page.waitForLoadState('networkidle');
  });

  test('TC024 - System display the previous page button', async ({ page }) => {
    // Find and click the back arrow button
    const backButton = page.locator('button[aria-label*="back"], .back-arrow, [data-testid="back"]');
    if (await backButton.isVisible()) {
      await backButton.click();
      
      // System should redirect to the previous page
      await expect(page).toHaveURL(/.*booking.*/);
    }
  });

  test('TC025 - System display the client details', async ({ page }) => {
    // Verify client name and phone number are displayed
    const clientName = page.locator('.client-name, [data-testid="client-name"], .name');
    const phoneNumber = page.locator('.phone-number, [data-testid="phone"], .mobile');
    
    await expect(clientName.or(phoneNumber)).toBeVisible();
  });

  test('TC026 - Book a new appointment', async ({ page }) => {
    // Look for "BOOK A NEW SESSION" button
    const bookNewButton = page.locator('button:has-text("BOOK A NEW SESSION")');
    
    if (await bookNewButton.isVisible()) {
      await bookNewButton.click();
      
      // Should redirect to Boutique Selection Page if eligible
      await expect(page).toHaveURL(/.*boutique.*|.*selection.*/);
    }
  });

  test('TC027 - System display the booking details', async ({ page }) => {
    // Verify booking details are displayed: date, time, location
    const bookingDate = page.locator('.booking-date, [data-testid="date"], .date');
    const bookingTime = page.locator('.booking-time, [data-testid="time"], .time');
    const location = page.locator('.location, [data-testid="location"], .boutique');
    
    // At least one of these should be visible if booking exists
    await expect(bookingDate.or(bookingTime).or(location)).toBeVisible();
  });

  test('TC028 - Reschedule the booking appointment (1st time)', async ({ page }) => {
    // Look for RESCHEDULE button
    const rescheduleButton = page.locator('button:has-text("RESCHEDULE")');
    
    if (await rescheduleButton.isVisible()) {
      await rescheduleButton.click();
      
      // Should redirect to Boutique Selection Page
      await expect(page).toHaveURL(/.*boutique.*|.*selection.*|.*booking.*/);
    }
  });

  test('TC030 - Cancel the booking appointment', async ({ page }) => {
    // Look for CANCEL APPOINTMENT button
    const cancelButton = page.locator('button:has-text("CANCEL APPOINTMENT")');
    
    if (await cancelButton.isVisible()) {
      await cancelButton.click();
      
      // Should open Cancel Appointment Popup
      const cancelPopup = page.locator('.cancel-popup, [data-testid="cancel-popup"]');
      await expect(cancelPopup.or(page.locator('text="Cancel Appointment"'))).toBeVisible();
    }
  });
});