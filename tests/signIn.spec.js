import { test, expect } from '@playwright/test';
import { SignInPage } from './pages/SignInPage.js';
import { HomePage } from './pages/HomePage.js';
import { TEST_USERS, TEST_PASSWORDS, TIMEOUTS } from './data/testData.js';

test.describe('Sign In Functionality', () => {
  let signInPage;
  let homePage;

  test.beforeEach(async ({ page }) => {
    signInPage = new SignInPage(page);
    homePage = new HomePage(page);
    await signInPage.goto();
  });

  test('TC001 - System displays the country code phone number', async ({ page }) => {
    // Wait for page to fully load
    await page.waitForTimeout(2000);
    
    // Verify that the page displays location code and country code elements
    const hasLocationCode = await page.locator('text=Location code').isVisible();
    const hasDisabledInput = await page.locator('input[disabled]').isVisible();
    
    // Either location code text or disabled input (country code field) should be visible
    expect(hasLocationCode || hasDisabledInput).toBeTruthy();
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
    const hasErrorMessage = await page.locator('text=Invalid phone number format').isVisible();
    expect(hasErrorMessage).toBeTruthy();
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
    
    // Verify password is initially masked
    await expect(await signInPage.isPasswordMasked()).toBeTruthy();
    
    // Look for the specific SVG password toggle button
    // Based on the error, there's an SVG with width="20" height="20" that's likely the toggle
    const viewPasswordButton = page.locator('div.cursor-pointer svg[width="20"][height="20"]').first();
    
    // Alternative: try the div that contains the SVG and has cursor-pointer class
    const alternativeToggle = page.locator('div.cursor-pointer:has(svg)').first();
    
    // Try the first approach
    try {
      await viewPasswordButton.waitFor({ timeout: 2000 });
      await viewPasswordButton.click();
    } catch (error) {
      // If first approach fails, try the alternative
      console.log('First selector failed, trying alternative...');
      await alternativeToggle.waitFor({ timeout: 3000 });
      await alternativeToggle.click();
    }
    
    // Wait a moment for the change to take effect
    await page.waitForTimeout(500);
    
    // Password should be unmasked (input type should change from 'password' to 'text')
    await expect(await signInPage.isPasswordMasked()).toBeFalsy();
  });

  test('TC005 - Login with invalid credentials', async ({ page }) => {
    // Enter valid phone number but invalid password
    await signInPage.fillPhoneNumber(TEST_USERS.CUSTOMER_CARE);
    await signInPage.fillPassword('wrongpassword');
    await signInPage.clickSignIn();
    
    // Wait a moment for any popup/error to appear
    await page.waitForTimeout(TIMEOUTS.SHORT);
    
    // System shows Unsuccessful Login Popup or error message
    const hasUnsuccessfulPopup = await signInPage.isUnsuccessfulPopupVisible();
    const hasErrorMessage = await signInPage.isErrorMessageVisible();
    
    expect(hasUnsuccessfulPopup || hasErrorMessage).toBeTruthy();
  });

  test('TC006 - Login with valid credentials', async ({ page }) => {
    // Enter valid phone number and password
    await signInPage.fillPhoneNumber(TEST_USERS.CUSTOMER_CARE);
    await signInPage.fillPassword(TEST_PASSWORDS.DEFAULT);
    await signInPage.clickSignIn();
    
    // Wait for success popup to appear
    await page.waitForTimeout(TIMEOUTS.SHORT);
    
    // Verify success popup is visible
    const isSuccessPopup = await signInPage.isSuccessPopupVisible();
    expect(isSuccessPopup).toBeTruthy();
    
    // Click Done button to proceed
    await signInPage.clickDone();
    
    // Wait for navigation to complete
    await page.waitForTimeout(TIMEOUTS.SHORT);
    
    // Verify redirect to homepage (could be /home or root /)
    const currentUrl = page.url();
    const isOnHomepage = currentUrl.includes('/home') || currentUrl.endsWith('/') || await page.locator('text=WELCOME').isVisible();
    expect(isOnHomepage).toBeTruthy();
  });

  test('TC007 - Close unsuccessful login popup', async ({ page }) => {
    // Trigger unsuccessful login first
    await signInPage.fillPhoneNumber(TEST_USERS.CUSTOMER_CARE);
    await signInPage.fillPassword('wrongpassword');
    await signInPage.clickSignIn();
    
    // Wait for popup/error to appear
    await page.waitForTimeout(TIMEOUTS.SHORT);
    
    // Wait for unsuccessful popup or error message to appear
    const hasUnsuccessfulPopup = await signInPage.isUnsuccessfulPopupVisible();
    const hasErrorMessage = await signInPage.isErrorMessageVisible();
    
    expect(hasUnsuccessfulPopup || hasErrorMessage).toBeTruthy();
    
    // If there's a popup with close button, click it
    if (hasUnsuccessfulPopup) {
      await signInPage.clickClose();
      // Popup should be closed
      await expect(await signInPage.isUnsuccessfulPopupVisible()).toBeFalsy();
    }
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
      await expect(page).toHaveURL(/.*\/(home)?$/);
    }
  });
});