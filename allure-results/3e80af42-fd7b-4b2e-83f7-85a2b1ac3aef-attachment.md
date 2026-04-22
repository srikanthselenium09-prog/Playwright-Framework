# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Chapter04\Handlingpopups.spec.ts >> POP UP in the Playwright
- Location: tests\Chapter04\Handlingpopups.spec.ts:15:1

# Error details

```
Error: page.waitForTimeout: Test ended.
```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test';
  2  | 
  3  | test('Alerts in the playwright',{tag:['@SmokeTesting']},async({page})=>{
  4  |     await page.goto("https://www.selenium.dev/documentation/webdriver/interactions/alerts/");
  5  |     
  6  |     page.once('dialog',dialog =>{
  7  |         dialog.accept();
  8  |         console.log(`Alert message is : ${dialog.message()}`);
  9  |         console.log(`Dialog Type is : ${dialog.type()}`);
  10 |     })
  11 |     await page.waitForTimeout(6000);
  12 |     await page.getByText('See an example alert',{exact:true}).click();
  13 | });
  14 | 
  15 | test('POP UP in the Playwright',{tag:['@SmokeTesting','@RegressionTesting']},async({page})=>{
  16 |      await page.goto("https://www.selenium.dev/documentation/webdriver/interactions/alerts/");
  17 |      page.once('dialog',dialog =>{
  18 |         // dialog.dismiss();
  19 |         dialog.accept();
  20 |         console.log(`Get POP UP message : ${dialog.message()}`);
  21 |         console.log(`Dialog Type is : ${dialog.type()}`);
  22 |      })
> 23 |      await page.waitForTimeout(6000);
     |                 ^ Error: page.waitForTimeout: Test ended.
  24 |      await page.getByText('See a sample confirm',{exact:true}).click();
  25 | });
  26 | 
  27 | test('Prompt pop up',async({page})=>{
  28 |     await page.goto("https://www.selenium.dev/documentation/webdriver/interactions/alerts/");
  29 |     page.once('dialog',async(dialog)=>{
  30 |         await page.waitForTimeout(6000);
  31 |         console.log(`Get Prompt message : ${dialog.message()}`);
  32 |         console.log(`Dialog Type is : ${dialog.type()}`);
  33 |         await dialog.accept('Playwright');
  34 |     })
  35 |     
  36 |     await page.getByText('See a sample prompt',{exact : true}).click();
  37 | });
  38 | 
  39 | 
  40 | //Note : Running the Alerts and POP UPs using the Tags.
  41 | // Command : npx playwright test tests/Chapter04/Handlingpopups.spec.ts --grep '@SmokeTesting'.
```