import { test, expect } from '@playwright/test';

test('Checkboxes in the Playwright', async ({ page }) => {
    await page.goto("https://jqueryui.com/checkboxradio/");
    // const iframe = page.frameLocator(".demo-frame");
    // await expect(iframe.locator('[for="radio-1"]')).not.toBeChecked();
    // await iframe.locator('[for="radio-1"]').check();
    // await expect(iframe.locator('[for="radio-1"]')).toBeChecked();
       const iframe = page.frameLocator(".demo-frame");
       const checkboxes = iframe.locator('[class="ui-checkboxradio-icon ui-corner-all ui-icon ui-icon-background ui-icon-blank"]');
       const listofcheckboxes = await checkboxes.all();
       console.log(`Number of checkboxes : ${listofcheckboxes}`);
       await checkboxes.nth(10).check();
});