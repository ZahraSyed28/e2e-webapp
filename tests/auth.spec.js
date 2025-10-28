const { test, expect } = require('@playwright/test');

function uniqueEmail() {
  return `user${Date.now()}@example.com`;
}

test.describe('Authentication Flow', () => {
  test('Signup → Login → Logout', async ({ page, baseURL }) => {
    const email = uniqueEmail();
    const password = 'Password123';

    // Visit Signup page
    await page.goto(`${baseURL}/signup.html`);
    await page.fill('#email', email);
    await page.fill('#password', password);
    await page.click('button[type="submit"]');

    await expect(page.locator('#message')).toHaveText('Account created!');

    // Login page redirect
    await page.waitForURL(`${baseURL}/login.html`);
    await page.fill('#email', email);
    await page.fill('#password', password);
    await page.click('button[type="submit"]');

    // Verify dashboard
    await expect(page.locator('#welcome')).toContainText(email);
    await expect(page.locator('#logout')).toBeVisible();

    // Logout
    await page.click('#logout');
    await expect(page.locator('text=Signup')).toBeVisible();
  });

  test('should show error for duplicate signup', async ({ page, baseURL }) => {
    const email = 'duplicate@example.com';
    const password = '12345678';

    await page.goto(`${baseURL}/signup.html`);
    await page.fill('#email', email);
    await page.fill('#password', password);
    await page.click('button[type="submit"]');
    await page.waitForTimeout(500);

    // Try again with same email
    await page.goto(`${baseURL}/signup.html`);
    await page.fill('#email', email);
    await page.fill('#password', password);
    await page.click('button[type="submit"]');
    await expect(page.locator('#message')).toHaveText('User already exists!');
  });

  test('should show error for unregistered user login', async ({ page, baseURL }) => {
    // Try to login with an email that doesn't exist
    await page.goto(`${baseURL}/login.html`);
    await page.fill('#email', 'nonexistent@example.com');
    await page.fill('#password', 'wrongpassword');
    await page.click('button[type="submit"]');
    
    // Wait for error message
    await page.waitForTimeout(500);
    await expect(page.locator('#message')).toHaveText('Invalid credentials!');
  });

  test('should show error for wrong password', async ({ page, baseURL }) => {
    const email = uniqueEmail();
    const password = 'CorrectPassword123';
    const wrongPassword = 'WrongPassword456';

    // First, create a user
    await page.goto(`${baseURL}/signup.html`);
    await page.fill('#email', email);
    await page.fill('#password', password);
    await page.click('button[type="submit"]');
    await page.waitForTimeout(500);

    // Now try to login with wrong password
    await page.goto(`${baseURL}/login.html`);
    await page.fill('#email', email);
    await page.fill('#password', wrongPassword);
    await page.click('button[type="submit"]');
    
    // Wait for error message
    await page.waitForTimeout(500);
    await expect(page.locator('#message')).toHaveText('Invalid credentials!');
  });
});
