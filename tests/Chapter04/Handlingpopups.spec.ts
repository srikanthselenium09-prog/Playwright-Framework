import {test,expect} from '@playwright/test';

test('Alerts in the playwright',{tag:['@SmokeTesting']},async({page})=>{
    await page.goto("https://www.selenium.dev/documentation/webdriver/interactions/alerts/");
    
    page.once('dialog',dialog =>{
        dialog.accept();
        console.log(`Alert message is : ${dialog.message()}`);
        console.log(`Dialog Type is : ${dialog.type()}`);
    })
    await page.waitForTimeout(6000);
    await page.getByText('See an example alert',{exact:true}).click();
});

test('POP UP in the Playwright',{tag:['@SmokeTesting','@RegressionTesting']},async({page})=>{
     await page.goto("https://www.selenium.dev/documentation/webdriver/interactions/alerts/");
     page.once('dialog',dialog =>{
        // dialog.dismiss();
        dialog.accept();
        console.log(`Get POP UP message : ${dialog.message()}`);
        console.log(`Dialog Type is : ${dialog.type()}`);
     })
     await page.waitForTimeout(6000);
     await page.getByText('See a sample confirm',{exact:true}).click();
});

test('Prompt pop up',async({page})=>{
    await page.goto("https://www.selenium.dev/documentation/webdriver/interactions/alerts/");
    page.once('dialog',async(dialog)=>{
        await page.waitForTimeout(6000);
        console.log(`Get Prompt message : ${dialog.message()}`);
        console.log(`Dialog Type is : ${dialog.type()}`);
        await dialog.accept('Playwright');
    })
    
    await page.getByText('See a sample prompt',{exact : true}).click();
});


//Note : Running the Alerts and POP UPs using the Tags.
// Command : npx playwright test tests/Chapter04/Handlingpopups.spec.ts --grep '@SmokeTesting'.