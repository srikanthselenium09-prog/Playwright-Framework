import{test,expect} from '@playwright/test';

test('Login page Functionality for Test 1',{tag:['@SmokeTesting']},async({page}) =>{
    await page.goto("https://jqueryui.com/datepicker/");
    const iframe = page.frameLocator('[class="demo-frame"]');
   await iframe.locator("[id='datepicker']").click();
    await iframe.locator("//a[text()='15']").click();
    
});

test('Login page Functionality for Test 2',{tag:['@SmokeTesting','@Regression Testing']},async({page}) =>{
    await page.goto("https://jqueryui.com/datepicker/");
    const iframe = page.frameLocator('[class="demo-frame"]');
   await iframe.locator("[id='datepicker']").click();
    await iframe.locator("//a[text()='15']").click();
    
});

test('Login page Functionality for Test 3',{tag:['@Regression Testing']},async({page}) =>{
    await page.goto("https://jqueryui.com/datepicker/");
    const iframe = page.frameLocator('[class="demo-frame"]');
   await iframe.locator("[id='datepicker']").click();
    await iframe.locator("//a[text()='15']").click();
});
test('Login page Functionality for Test 4',{tag:['@Regression Testing']},async({page}) =>{
    await page.goto("https://jqueryui.com/datepicker/");
    const iframe = page.frameLocator('[class="demo-frame"]');
   await iframe.locator("[id='datepicker']").click();
    await iframe.locator("//a[text()='15']").click();
});

// command to run the tags is in Terminal 
// npx playwright test  --grep '@SmokeTesting'