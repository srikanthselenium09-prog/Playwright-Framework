import {test,expect} from '@playwright/test';

test('Using for loop in Playwright',async({page})=>{

    await page.goto("https://github.com/BakkappaN");
    const repolinks  = await page.$$('.repo');
    for(let index=0;index<repolinks.length;index++){
        const links = await repolinks[index]?.textContent();
        console.log(`List of values from the loop : ${links}`);
    }
    
});