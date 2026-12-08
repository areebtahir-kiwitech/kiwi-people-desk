import { test, expect } from '@playwright/test';
import path from 'node:path';

test.use({
    storageState: path.resolve(__dirname, '../auth/user.json')
});

test('Verify authenticated user can access dashboard', async ({ page }) => {

    await page.goto('https://people-desk-dev-web.kiwi-internal.com/');

    // Verify dashboard is accessible
    await expect(
        page.locator('.user-email')).toBeVisible();

});

