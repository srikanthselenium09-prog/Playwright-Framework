import { test, expect } from '@playwright/test';

test('Login Testcase Functionality', async ({ page }) => {

  await test.step('Navigate to the URL', async () => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
  });
  await test.step('Enter the Username and Password', async () => {
    await page.getByRole('textbox', { name: 'username' }).click();
    await page.getByRole('textbox', { name: 'username' }).fill("Admin");
    await page.getByRole('textbox', { name: 'password' }).click();
    await page.getByRole('textbox', { name: 'password' }).fill("admin123");
    // Full Page Screenshot.
    // await page.screenshot({path:'./Screenshots/FullpageScreenshot.png',fullPage:true});
    await page.getByRole('button', { name: 'Login' }).click();
  });
  await test.step('validate the Dashboard message in Heading', async () => {
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    //Page Screenhsot.
    // await page.screenshot({path:'./Screenshots/pagescreenshot.png'});
  });
  await test.step('validation related to MyInfo', async () => {
    // await page.locator("//i[contains(@class,'userdropdown-icon')]").click();
    // await page.getByRole('menuitem', { name: 'Logout' }).click();
    await page.getByRole('link',{name : 'My Info'}).click();
    await page.getByRole('link',{name : 'Contact Details'}).click();
    await page.locator("//i[contains(@class,'select-text--arrow')]").click();
    // await page.getByRole('option',{name : 'Algeria'}).click();
    await page.locator("//div[@class='oxd-select-option']/span[text()='India']").click();


  });
});