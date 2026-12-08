import { test, expect } from '@playwright/test';

// Reuse the previously saved authenticated session
test.use({
    storageState: 'auth/user.json'
});

test('Create a ticket and verify it opens', async ({ page }) => {

    // STEP 1: Navigate to People Desk using the saved session
    await page.goto('/')


    // STEP 2: Verify the user is already authenticated (email visible)
    await expect(page.locator('.user-email')).toBeVisible()

    
    // STEP 3: Click on "Raise a NEW Ticket"
    const messageBox = page.getByRole('textbox', {
    name: 'Type your message'
    });

    // STEP 4: Select a ticket category
    await page.getByRole('button', { name: /select category/i }).click();
    await page.getByText('Payroll & Salary', { exact: true }).last().click();

    // STEP 5: Enter the ticket description
    await messageBox.fill('Hi can you pls release my salary?')

    // STEP 6: Click the Send button
    const SendBtn=await page.locator('.send-btn')
    await SendBtn.click()

    // STEP 7: Verify that the ticket is successfully created
    await expect(page.getByText('Ticket created successfully')).toBeVisible()

});

test('Verify that files larger than 2mb are not accepted', async ({ page }) => {


    await page.goto('/')

    await expect(page.locator('.user-email')).toBeVisible()

    const messageBox = page.getByRole('textbox', {
    name: 'Type your message'
    });

    await page.getByRole('button', { name: /select category/i }).click();
    await page.getByText('Payroll & Salary', { exact: true }).last().click();

    await messageBox.fill('Hi can you pls release my salary?')

    const [fileChooser] = await Promise.all([
    page.waitForEvent('filechooser'),
    page.getByRole('button', { name: /attach files/i }).click()
    ]);

    await fileChooser.setFiles(
        'C:/Users/KiwiTech.KT-PCLAP-198/Downloads/sample-5mb.jpg'
    );

    const SendBtn=page.locator('.send-btn')
    await SendBtn.click()

    await expect(page.getByText('"sample-5mb.jpg" exceeds the 2 MB size limit.')).toBeVisible()

});

test('Verify that more than 5 files are not accepted', async ({ page }) => {


    await page.goto('/')

    await expect(page.locator('.user-email')).toBeVisible()

    const messageBox = page.getByRole('textbox', {
    name: 'Type your message'
    });

    await page.getByRole('button', { name: /select category/i }).click();
    await page.getByText('Payroll & Salary', { exact: true }).last().click();

    await messageBox.fill('Hi can you pls release my salary?')

    const [fileChooser] = await Promise.all([
    page.waitForEvent('filechooser'),
    page.getByRole('button', { name: /attach files/i }).click()
    ]);

    await fileChooser.setFiles([
        'C:/Users/KiwiTech.KT-PCLAP-198/Downloads/sample1.jpg',
        'C:/Users/KiwiTech.KT-PCLAP-198/Downloads/sample2.jpg',
        'C:/Users/KiwiTech.KT-PCLAP-198/Downloads/sample3.jpg',
        'C:/Users/KiwiTech.KT-PCLAP-198/Downloads/sample4.jpg',
        'C:/Users/KiwiTech.KT-PCLAP-198/Downloads/sample5.jpg',
        'C:/Users/KiwiTech.KT-PCLAP-198/Downloads/sample6.jpg']
    );

    const SendBtn=page.locator('.send-btn')
    await SendBtn.click()

    await expect(page.getByText('You can upload a maximum of 5 files.')).toBeVisible()

});


test('Verify that correct ticket shows after searching', async ({ page }) => {

    await page.goto('/');

    const myTicket = '1286';

    await expect(page.locator('.user-email')).toBeVisible();

    // Open search
    const searchIcon = page.locator(
        'aside.left-sidebar.my-dashboard-sidebar button.topbar-icon-btn:nth-of-type(2)'
    );
    await searchIcon.click();

    // Search by ticket ID
    const searchInput = page.locator('.sidebar-search-input');
    await searchInput.fill(myTicket);
    await searchInput.fill(myTicket);

    await page.waitForTimeout(1000);

    // Click the first matching result
    const resultItem = page.locator('.sidebar-ticket-item').first();
    await expect(resultItem).toBeVisible();
    await resultItem.click();

    // Verify the opened ticket ID
    await expect(page.locator('.copy-id')).toContainText(myTicket);

});







