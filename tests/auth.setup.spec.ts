import { test, expect } from '@playwright/test';


test('Authenticate using Google SSO', async ({ page }) => {

    // Open People Desk
    await page.goto('https://people-desk-dev-web.kiwi-internal.com/');

    // Pause execution so we can log in manually
    await page.pause();

    // Save authenticated browser session
    await page.context().storageState({
        path: 'auth/user.json'
    });

    console.log('Authentication state saved successfully');

}); 