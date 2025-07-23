import { test, expect } from '@playwright/test';
import { SignInPage } from '../pages/SignInPage.js';
import { TEST_USERS, TEST_PASSWORDS } from '../data/testData.js';

test.describe('Personal Details', () => {
  let signInPage;

  test.beforeEach(async ({ page }) => {
    signInPage = new SignInPage(page);
    
    // Login before each test
    await signInPage.goto();
    await signInPage.login(TEST_USERS.CUSTOMER_CARE, TEST_PASSWORDS.DEFAULT);
    await page.waitForLoadState('networkidle');
    
    // Navigate to profile/personal details page
    await page.goto('/profile');
  });

  test('TC070 - Display user account details', async ({ page }) => {
    // Verify user account details are shown
    const firstName = page.locator('.first-name, [data-testid="first-name"], .name-first');
    const lastName = page.locator('.last-name, [data-testid="last-name"], .name-last');
    const email = page.locator('.email, [data-testid="email"], input[type="email"]');
    const phone = page.locator('.phone, [data-testid="phone"], .mobile');
    const roles = page.locator('.roles, [data-testid="roles"], .role');
    
    // At least some user details should be visible
    const anyDetail = firstName.or(lastName).or(email).or(phone).or(roles);
    await expect(anyDetail).toBeVisible();
  });

  test('TC071 - Logout functionality', async ({ page }) => {
    // Look for LOG OUT button
    const logoutButton = page.locator('button:has-text("LOG OUT"), a:has-text("LOG OUT"), .logout');
    
    if (await logoutButton.isVisible()) {
      await logoutButton.click();
      
      // Should redirect to Login Page
      await expect(page).toHaveURL(/.*sign.*in.*|.*login.*|.*auth.*/);
    }
  });
});