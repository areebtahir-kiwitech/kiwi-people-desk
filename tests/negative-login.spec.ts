import { test, expect } from '@playwright/test';

test('Verify non-organizational email cannot access application', async ({ browser }) => {

    // STEP 1: Create a fresh browser context without saved authentication
    const context = await browser.newContext();

    const page = await context.newPage();

    // STEP 2: Navigate to People Desk
    await page.goto('/');

    // STEP 3: Click Sign in with Google
    const googleLoginButton = page.getByRole('button', {
        name: 'Sign in with Google. Opens in new tab'
    }).first();

    // STEP 4: Wait for Google authentication popup
    const [googlePage] = await Promise.all([
        context.waitForEvent('page'),
        googleLoginButton.click()
    ]);

    // STEP 5: Complete Google login manually using a non-organizational account
    await googlePage.pause();

    // STEP 6: Verify that organizational access is denied
    // Replace this locator with the actual rejection message
    await expect(
        page.getByText(/only.*kiwitech.com|organizational account/i)
    ).toBeVisible();

    // STEP 7: Verify user cannot access the application dashboard
    await expect(
        page.getByText('areeb.tahir@kiwitech.com')
    ).not.toBeVisible();

    await context.close();

});