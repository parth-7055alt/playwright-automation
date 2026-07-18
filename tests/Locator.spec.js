import { test, expect } from '@playwright/test';

test('locator', async ({ page }) => {

    await page.goto('https://customer.terotam.com/user/login')
    // await page.locator("id=username").fill('PTX0007')
    // await page.locator("id=password").fill('Marvel@321')

    // await page.getByText('LOG IN', { exact: true }).click()

    await page.getByPlaceholder('Enter email or username or mobile.').fill('PTX0007');
    await page.getByPlaceholder('Password').fill('Marvel@321');

    await page.getByRole('button', { name: 'LOG IN' }).click();
    await page.waitForURL(/\/login-session|\/dashboard\/complaint\//, { timeout: 15000 })
    await expect(page).toHaveURL(/\/login-session|\/dashboard\/complaint\//)

    if (page.url().includes('/dashboard/complaint/')) {
        const profile = page.locator('div.rightprofile');
        await expect(profile).toBeVisible();
    }

    // find list of modules
    const modules = page.locator('.ant-menu-title-content');
    await modules.first().waitFor({ state: 'visible', timeout: 15000 }).catch(() => { });

    const moduleNames = await modules.allTextContents();
    console.log('Module names:', moduleNames);
})