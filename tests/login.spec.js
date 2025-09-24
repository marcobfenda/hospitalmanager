import { test, expect } from '@playwright/test';

test.describe('Hospital Management System', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000');
  });

  test('should display login page', async ({ page }) => {
    await expect(page).toHaveTitle(/Hospital Management System/);
    await expect(page.locator('h2')).toContainText('Hospital Management System');
    await expect(page.locator('input[name="email"]')).toBeVisible();
    await expect(page.locator('input[name="password"]')).toBeVisible();
  });

  test('should login with admin credentials', async ({ page }) => {
    await page.fill('input[name="email"]', 'admin@hospital.com');
    await page.fill('input[name="password"]', 'password');
    await page.click('button[type="submit"]');
    
    await expect(page).toHaveURL('http://localhost:3000/');
    await expect(page.locator('h1')).toContainText('Dashboard');
  });

  test('should login with doctor credentials', async ({ page }) => {
    await page.fill('input[name="email"]', 'doctor@hospital.com');
    await page.fill('input[name="password"]', 'password');
    await page.click('button[type="submit"]');
    
    await expect(page).toHaveURL('http://localhost:3000/');
    await expect(page.locator('h1')).toContainText('Dashboard');
  });

  test('should login with receptionist credentials', async ({ page }) => {
    await page.fill('input[name="email"]', 'receptionist@hospital.com');
    await page.fill('input[name="password"]', 'password');
    await page.click('button[type="submit"]');
    
    await expect(page).toHaveURL('http://localhost:3000/');
    await expect(page.locator('h1')).toContainText('Dashboard');
  });

  test('should display dashboard statistics', async ({ page }) => {
    // Login first
    await page.fill('input[name="email"]', 'admin@hospital.com');
    await page.fill('input[name="password"]', 'password');
    await page.click('button[type="submit"]');
    
    await expect(page.locator('text=Total Patients')).toBeVisible();
    await expect(page.locator('text=Total Doctors')).toBeVisible();
    await expect(page.locator('text=Total Appointments')).toBeVisible();
  });

  test('should navigate to patients page', async ({ page }) => {
    // Login first
    await page.fill('input[name="email"]', 'admin@hospital.com');
    await page.fill('input[name="password"]', 'password');
    await page.click('button[type="submit"]');
    
    await page.click('text=Patients');
    await expect(page).toHaveURL('http://localhost:3000/patients');
    await expect(page.locator('h1')).toContainText('Patients');
  });

  test('should navigate to doctors page', async ({ page }) => {
    // Login first
    await page.fill('input[name="email"]', 'admin@hospital.com');
    await page.fill('input[name="password"]', 'password');
    await page.click('button[type="submit"]');
    
    await page.click('text=Doctors');
    await expect(page).toHaveURL('http://localhost:3000/doctors');
    await expect(page.locator('h1')).toContainText('Doctors');
  });

  test('should navigate to appointments page', async ({ page }) => {
    // Login first
    await page.fill('input[name="email"]', 'admin@hospital.com');
    await page.fill('input[name="password"]', 'password');
    await page.click('button[type="submit"]');
    
    await page.click('text=Appointments');
    await expect(page).toHaveURL('http://localhost:3000/appointments');
    await expect(page.locator('h1')).toContainText('Appointments');
  });

  test('should logout successfully', async ({ page }) => {
    // Login first
    await page.fill('input[name="email"]', 'admin@hospital.com');
    await page.fill('input[name="password"]', 'password');
    await page.click('button[type="submit"]');
    
    await page.click('text=Logout');
    await expect(page).toHaveURL('http://localhost:3000/login');
  });
});
