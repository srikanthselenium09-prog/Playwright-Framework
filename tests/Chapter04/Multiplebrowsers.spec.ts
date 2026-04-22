import { test, expect } from '@playwright/test';

test('Login Testcase Functionality', async ({page,browser}) => {

    // await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    // await page.getByRole('textbox', { name: 'username' }).click();
    // await page.getByRole('textbox', { name: 'username' }).fill("Admin");
    // await page.getByRole('textbox', { name: 'password' }).click();
    // await page.getByRole('textbox', { name: 'password' }).fill("admin123");
    // await page.getByRole('button', { name: 'Login' }).click();
    // await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    // await page.locator("//i[contains(@class,'userdropdown-icon')]").click();
    // await page.getByRole('menuitem', { name: 'Logout' }).click();

    // Creating New Browser Session in the same test cases for example multiple browsers.
    const context = await browser.newContext();
    const page1 = await context.newPage();
    await page1.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page1.getByRole('textbox', { name: 'username' }).click();
    await page1.getByRole('textbox', { name: 'username' }).fill("Admin");
    await page1.getByRole('textbox', { name: 'password' }).click();
    await page1.getByRole('textbox', { name: 'password' }).fill("admin123");
    await page1.getByRole('button', { name: 'Login' }).click();
    await expect(page1.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    await page1.locator("//i[contains(@class,'userdropdown-icon')]").click();
    await page1.getByRole('menuitem', { name: 'Logout' }).click();

    await page.waitForTimeout(6000);
    const newtab = await context.newPage();
    await newtab.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await newtab.getByRole('textbox', { name: 'username' }).click();
    await newtab.getByRole('textbox', { name: 'username' }).fill("Admin");
    await newtab.getByRole('textbox', { name: 'password' }).click();
    await newtab.getByRole('textbox', { name: 'password' }).fill("admin123");
});