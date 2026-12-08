import {test,expect} from '@playwright/test'

test('Verify Google SSO login',async ({page}) => {
    await page.goto('https://people-desk-dev-web.kiwi-internal.com/')

     const googleLoginButton = page.getByRole('button', {
        name: 'Sign in with Google. Opens in new tab'
    }).first();

    await expect(googleLoginButton).toBeVisible();
})

test('Verify Google SSO redirection', async ({ page }) => {

    await page.goto('https://people-desk-dev-web.kiwi-internal.com/');

    const googleLoginButton = page.getByRole('button', {
        name: 'Sign in with Google. Opens in new tab'
    }).first();

    await expect(googleLoginButton).toBeVisible();

    // Click Google SSO button
    await googleLoginButton.click();

    // Verify Google authentication page opens in a new tab
    const googlePagePromise = page.context().waitForEvent('page');

    //To start listening for the new page before clicking the button
    const [googlePage] = await Promise.all([
    page.context().waitForEvent('page'),
    googleLoginButton.click()
    ]);

    await expect(googlePage).toHaveURL(/accounts\.google\.com/);

});