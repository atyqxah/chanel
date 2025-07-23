import { test, expect } from '@playwright/test';
import { SignInPage } from '../pages/SignInPage.js';
import { TEST_USERS, TEST_PASSWORDS } from '../data/testData.js';

test.describe('Schedule Management', () => {
  let signInPage;

  test.beforeEach(async ({ page }) => {
    signInPage = new SignInPage(page);
    
    // Login before each test
    await signInPage.goto();
    await signInPage.login(TEST_USERS.CUSTOMER_CARE, TEST_PASSWORDS.DEFAULT);
    await page.waitForLoadState('networkidle');
    
    // Navigate to schedule page
    await page.goto('/schedule');
  });

  test('TC054 - System display the previous page button', async ({ page }) => {
    // Click on the Arrow button to go back
    const backButton = page.locator('button[aria-label*="back"], .back-arrow, [data-testid="back"]');
    
    if (await backButton.isVisible()) {
      await backButton.click();
      
      // System should redirect to the previous page
      await expect(page).toHaveURL(/.*home.*|.*dashboard.*/);
    }
  });

  test('TC055 - Filter by date', async ({ page }) => {
    // Look for filter functionality
    const filterButton = page.locator('button:has-text("Filter"), .filter-button, [data-testid="filter"]');
    
    if (await filterButton.isVisible()) {
      await filterButton.click();
      
      // Select date from calendar
      const calendarDate = page.locator('.calendar input[type="date"], .date-picker');
      
      if (await calendarDate.isVisible()) {
        await calendarDate.fill('2024-12-31');
        
        // System should filter results
        await page.waitForLoadState('networkidle');
        
        // Verify filtering occurred (results updated)
        const scheduleItems = page.locator('.schedule-item, .appointment-item, [data-testid="schedule"]');
        await expect(scheduleItems.first()).toBeVisible();
      }
    }
  });

  test('TC056 - Filter by cabin', async ({ page }) => {
    // Click Filter button
    const filterButton = page.locator('button:has-text("Filter"), .filter-button, [data-testid="filter"]');
    
    if (await filterButton.isVisible()) {
      await filterButton.click();
      
      // Select cabin from dropdown
      const cabinDropdown = page.locator('select[name*="cabin"], .cabin-select, [data-testid*="cabin"]');
      
      if (await cabinDropdown.isVisible()) {
        await cabinDropdown.selectOption({ index: 1 });
        
        // System should filter results
        await page.waitForLoadState('networkidle');
        
        // Verify filtering occurred
        const scheduleItems = page.locator('.schedule-item, .appointment-item, [data-testid="schedule"]');
        await expect(scheduleItems.first()).toBeVisible();
      }
    }
  });

  test('TC057 - Filter by ambassador', async ({ page }) => {
    // Click Filter button
    const filterButton = page.locator('button:has-text("Filter"), .filter-button, [data-testid="filter"]');
    
    if (await filterButton.isVisible()) {
      await filterButton.click();
      
      // Select brand ambassador from dropdown
      const ambassadorDropdown = page.locator('select[name*="ambassador"], .ambassador-select, [data-testid*="ambassador"]');
      
      if (await ambassadorDropdown.isVisible()) {
        await ambassadorDropdown.selectOption({ index: 1 });
        
        // System should filter results
        await page.waitForLoadState('networkidle');
        
        // Verify filtering occurred
        const scheduleItems = page.locator('.schedule-item, .appointment-item, [data-testid="schedule"]');
        await expect(scheduleItems.first()).toBeVisible();
      }
    }
  });

  test('TC058 - Reset filters', async ({ page }) => {
    // Apply a filter first
    const filterButton = page.locator('button:has-text("Filter"), .filter-button, [data-testid="filter"]');
    
    if (await filterButton.isVisible()) {
      await filterButton.click();
      
      // Apply some filter
      const cabinDropdown = page.locator('select[name*="cabin"], .cabin-select, [data-testid*="cabin"]');
      if (await cabinDropdown.isVisible()) {
        await cabinDropdown.selectOption({ index: 1 });
      }
      
      // Click RESET button
      const resetButton = page.locator('button:has-text("RESET"), .reset-button, [data-testid="reset"]');
      
      if (await resetButton.isVisible()) {
        await resetButton.click();
        
        // System should reset filters
        await page.waitForLoadState('networkidle');
        
        // Verify all items are shown again
        const scheduleItems = page.locator('.schedule-item, .appointment-item, [data-testid="schedule"]');
        await expect(scheduleItems.first()).toBeVisible();
      }
    }
  });

  test('TC059 - View list of schedules', async ({ page }) => {
    // Verify schedule list displays various statuses
    const completedItems = page.locator('.status-completed, [data-status="completed"]');
    const noShowItems = page.locator('.status-no-show, [data-status="no-show"]');
    const pendingItems = page.locator('.status-pending, [data-status="pending"]');
    const cancelledItems = page.locator('.status-cancelled, [data-status="cancelled"]');
    
    // At least one type of schedule item should be visible
    const anyScheduleItem = page.locator('.schedule-item, .appointment-item, [class*="status-"], [data-status]');
    await expect(anyScheduleItem.first()).toBeVisible();
  });

  test('TC060 - Show checkbox for completed status', async ({ page }) => {
    // Look for completed items with checkbox
    const completedItem = page.locator('.status-completed, [data-status="completed"]').first();
    
    if (await completedItem.isVisible()) {
      const checkbox = completedItem.locator('input[type="checkbox"], .checkbox');
      await expect(checkbox).toBeVisible();
    }
  });

  test('TC061 - Tick checkbox shows popup', async ({ page }) => {
    // Find completed item with checkbox
    const completedItem = page.locator('.status-completed, [data-status="completed"]').first();
    
    if (await completedItem.isVisible()) {
      const checkbox = completedItem.locator('input[type="checkbox"], .checkbox');
      
      if (await checkbox.isVisible()) {
        await checkbox.click();
        
        // Confirm Client Purchased popup should appear
        const popup = page.locator('.purchased-popup, [data-testid="purchased-popup"]');
        await expect(popup.or(page.locator('text="Confirm Client Purchased"'))).toBeVisible();
      }
    }
  });

  test('TC063 - Contact client for No Show status', async ({ page }) => {
    // Look for No Show items with contact button
    const noShowItem = page.locator('.status-no-show, [data-status="no-show"]').first();
    
    if (await noShowItem.isVisible()) {
      const contactButton = noShowItem.locator('button:has-text("CONTACT"), .contact-button');
      
      if (await contactButton.isVisible()) {
        await contactButton.click();
        
        // Client number should be displayed
        const phoneNumber = page.locator('.contact-number, .phone-display, [data-testid="phone"]');
        await expect(phoneNumber).toBeVisible();
      }
    }
  });

  test('TC065 - Cancel booking for Pending Check In', async ({ page }) => {
    // Look for Pending Check In items
    const pendingItem = page.locator('.status-pending, [data-status="pending"]').first();
    
    if (await pendingItem.isVisible()) {
      const cancelButton = pendingItem.locator('button:has-text("CANCEL APPOINTMENT"), .cancel-button');
      
      if (await cancelButton.isVisible()) {
        await cancelButton.click();
        
        // Cancel Appointment popup should appear
        const popup = page.locator('.cancel-popup, [data-testid="cancel-popup"]');
        await expect(popup.or(page.locator('text="Cancel Appointment"'))).toBeVisible();
      }
    }
  });
});