import{test,expect} from '@playwright/test';

test('Login page Functionality',async({page}) =>{
    await page.goto("https://jqueryui.com/datepicker/");
    const iframe = page.frameLocator('[class="demo-frame"]');
   await iframe.locator("[id='datepicker']").click();
    await iframe.locator("//a[text()='15']").click();
    
});

// Note : When we want to run the same test case for multiple times then we have to use
// the command as "npx playwright test MyTest.spec.ts  --repeat-each=2"