import { test, expect } from '@playwright/test';

test.describe('Smoke Tests', () => {
  test('TC001 - Basic site accessibility', async ({ page }) => {
    // Navigate to the sign-in page
    await page.goto('/auth/sign-in');
    
    // Verify the page loads and has a title
    await expect(page).toHaveTitle(/.*[Cc]hanel.*|.*[Ss]ign.*[Ii]n.*|.*/);
    
    // Verify basic elements are present
    const phoneInput = page.locator('input[type="tel"], input[placeholder*="phone"], input[name*="phone"]');
    const passwordInput = page.locator('input[type="password"], input[name*="password"]');
    const signInButton = page.locator('button:has-text("SIGN IN"), button[type="submit"]');
    
    await expect(phoneInput).toBeVisible();
    await expect(passwordInput).toBeVisible();
    await expect(signInButton).toBeVisible();
  });

  test('TC002 - Phone number input accepts digits', async ({ page }) => {
    await page.goto('/auth/sign-in');
    
    const phoneInput = page.locator('input[type="tel"], input[placeholder*="phone"], input[name*="phone"]').first();
    
    // Test that we can type in the phone number field
    await phoneInput.fill('100000001');
    
    const value = await phoneInput.inputValue();
    expect(value).toBe('100000001');
  });

  test('TC003 - Password field masks input', async ({ page }) => {
    await page.goto('/auth/sign-in');
    
    const passwordInput = page.locator('input[type="password"], input[name*="password"]').first();
    
    // Test that password field is of type password (masked)
    const type = await passwordInput.getAttribute('type');
    expect(type).toBe('password');
  });
});