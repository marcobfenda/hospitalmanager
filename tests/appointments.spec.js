import { test, expect } from '@playwright/test';

test.describe('Appointment Management', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000');
    // Login as receptionist
    await page.fill('input[name="email"]', 'receptionist@hospital.com');
    await page.fill('input[name="password"]', 'password');
    await page.click('button[type="submit"]');
  });

  test('should book a new appointment', async ({ page }) => {
    await page.click('text=Appointments');
    await page.click('text=Book Appointment');
    
    // Select patient
    await page.selectOption('select', { index: 1 });
    
    // Select doctor
    await page.selectOption('select', { index: 1 });
    
    // Set date (tomorrow)
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dateString = tomorrow.toISOString().split('T')[0];
    await page.fill('input[type="date"]', dateString);
    
    // Set time
    await page.fill('input[type="time"]', '10:00');
    
    // Add notes
    await page.fill('textarea', 'Regular checkup');
    
    await page.click('button[type="submit"]');
    
    // Should show success or redirect
    await expect(page.locator('text=Regular checkup')).toBeVisible();
  });

  test('should filter appointments by date', async ({ page }) => {
    await page.click('text=Appointments');
    
    const today = new Date().toISOString().split('T')[0];
    await page.fill('input[type="date"]', today);
    
    // Should show appointments for today
    await expect(page.locator('table')).toBeVisible();
  });

  test('should filter appointments by status', async ({ page }) => {
    await page.click('text=Appointments');
    
    await page.selectOption('select', 'scheduled');
    
    // Should show only scheduled appointments
    await expect(page.locator('text=scheduled')).toBeVisible();
  });

  test('should edit appointment status', async ({ page }) => {
    await page.click('text=Appointments');
    await page.click('text=Edit');
    
    await page.selectOption('select', 'completed');
    await page.click('button[type="submit"]');
    
    await expect(page.locator('text=completed')).toBeVisible();
  });
});
