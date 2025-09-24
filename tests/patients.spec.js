import { test, expect } from '@playwright/test';

test.describe('Patient Management', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000');
    // Login as admin
    await page.fill('input[name="email"]', 'admin@hospital.com');
    await page.fill('input[name="password"]', 'password');
    await page.click('button[type="submit"]');
  });

  test('should create a new patient', async ({ page }) => {
    await page.click('text=Patients');
    await page.click('text=Add Patient');
    
    await page.fill('input[type="text"]', 'John Doe');
    await page.fill('input[type="number"]', '30');
    await page.selectOption('select', 'male');
    await page.fill('input[placeholder*="Contact"]', '555-1234');
    await page.fill('textarea', 'No significant medical history');
    
    await page.click('button[type="submit"]');
    
    await expect(page.locator('text=John Doe')).toBeVisible();
  });

  test('should search for patients', async ({ page }) => {
    await page.click('text=Patients');
    await page.fill('input[placeholder*="Search"]', 'John');
    
    // Should show filtered results
    await expect(page.locator('text=John Doe')).toBeVisible();
  });

  test('should edit a patient', async ({ page }) => {
    await page.click('text=Patients');
    await page.click('text=Edit');
    
    await page.fill('input[type="text"]', 'John Smith');
    await page.click('button[type="submit"]');
    
    await expect(page.locator('text=John Smith')).toBeVisible();
  });

  test('should delete a patient', async ({ page }) => {
    await page.click('text=Patients');
    await page.click('text=Delete');
    
    // Confirm deletion
    await page.click('text=OK');
    
    // Patient should be removed from the list
    await expect(page.locator('text=John Smith')).not.toBeVisible();
  });
});
