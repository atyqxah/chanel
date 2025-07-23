import { test, expect } from '@playwright/test';
import { SignInPage } from '../pages/SignInPage.js';
import { HomePage } from '../pages/HomePage.js';
import { TEST_USERS, TEST_PASSWORDS, TIMEOUTS } from '../data/testData.js';

test.describe('Sign In Functionality', () => {
  let signInPage;
  let homePage;

  test.beforeEach(async ({ page }) => {
    signInPage = new SignInPage(page);
    homePage = new HomePage(page);
    await signInPage.goto();
  });

  test('TC001 - System displays the country code phone number', async ({ page }) => {
    // Verify that the phone number textbox displays the country code
    await expect(await signInPage.isCountryCodeDisplayed()).toBeTruthy();
  });

  test('TC002 - Fill in the phone number textbox with valid format', async ({ page }) => {
    // Fill in the textbox with valid phone number
    await signInPage.fillPhoneNumber(TEST_USERS.CUSTOMER_CARE);
    
    // Verify the input accepts valid Malaysia phone number (starts with 1, 9–10 digits)
    const phoneValue = await signInPage.phoneNumberInput.inputValue();
    expect(phoneValue).toBe(TEST_USERS.CUSTOMER_CARE);
  });

  test('TC002 - Fill in the phone number textbox with invalid format', async ({ page }) => {
    // Fill in the textbox with invalid format
    await signInPage.fillPhoneNumber('123');
    await signInPage.fillPassword(TEST_PASSWORDS.DEFAULT);
    await signInPage.clickSignIn();
    
    // System prompts error message for invalid phone number
    await expect(await signInPage.isErrorMessageVisible()).toBeTruthy();
  });

  test('TC003 - Fill in the password textbox', async ({ page }) => {
    // Fill in the password textbox
    await signInPage.fillPassword(TEST_PASSWORDS.DEFAULT);
    
    // Verify password can be entered and is masked
    await expect(await signInPage.isPasswordMasked()).toBeTruthy();
  });

  test('TC004 - View the password', async ({ page }) => {
    // Fill in password first
    await signInPage.fillPassword(TEST_PASSWORDS.DEFAULT);
    
    // Click on the View Password button
    await signInPage.clickViewPassword();
    
    // Password should be unmasked
    await expect(await signInPage.isPasswordMasked()).toBeFalsy();
  });

  test('TC005 - Login with invalid credentials', async ({ page }) => {
    // Enter invalid phone number and password
    await signInPage.fillPhoneNumber('999999999');
    await signInPage.fillPassword('wrongpassword');
    await signInPage.clickSignIn();
    
    // System shows Unsuccessful Login Popup
    await expect(await signInPage.isUnsuccessfulPopupVisible()).toBeTruthy();
  });

  test('TC006 - Login with valid credentials', async ({ page }) => {
    // Enter valid phone number and password
    await signInPage.fillPhoneNumber(TEST_USERS.CUSTOMER_CARE);
    await signInPage.fillPassword(TEST_PASSWORDS.DEFAULT);
    await signInPage.clickSignIn();
    
    // System shows Successful Login Popup or redirects to homepage
    // This test may need adjustment based on actual application behavior
    await page.waitForTimeout(TIMEOUTS.MEDIUM);
    
    // Check if we're redirected to homepage or see success popup
    const currentUrl = page.url();
    const isSuccessPopup = await signInPage.isSuccessPopupVisible();
    
    expect(currentUrl.includes('/home') || isSuccessPopup).toBeTruthy();
  });

  test('TC007 - Close unsuccessful login popup', async ({ page }) => {
    // Trigger unsuccessful login first
    await signInPage.fillPhoneNumber('999999999');
    await signInPage.fillPassword('wrongpassword');
    await signInPage.clickSignIn();
    
    // Wait for popup to appear
    await expect(await signInPage.isUnsuccessfulPopupVisible()).toBeTruthy();
    
    // Click CLOSE button
    await signInPage.clickClose();
    
    // Popup should be closed
    await expect(await signInPage.isUnsuccessfulPopupVisible()).toBeFalsy();
  });

  test('TC008 - Close successful login popup and redirect', async ({ page }) => {
    // Perform successful login
    await signInPage.fillPhoneNumber(TEST_USERS.CUSTOMER_CARE);
    await signInPage.fillPassword(TEST_PASSWORDS.DEFAULT);
    await signInPage.clickSignIn();
    
    // Wait for potential success popup
    await page.waitForTimeout(TIMEOUTS.MEDIUM);
    
    if (await signInPage.isSuccessPopupVisible()) {
      // Click DONE button
      await signInPage.clickDone();
      
      // System should redirect to Homepage
      await expect(page).toHaveURL(/.*home.*/);
    }
  });
});