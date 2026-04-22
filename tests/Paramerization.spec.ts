import {test,expect} from '@playwright/test';

const parameter = [
    'Playwright by Testers Talk',
    'Cypress by Testers Talk',
    'API Testing by Testers Talk'
];

for(const searchvalue of parameter){
    test(`functionality of Params - ${searchvalue}`,async({page})=>{
        await page.goto("https://www.google.com");
        await page.getByLabel('Search',{exact: true}).fill(searchvalue);
        await page.getByLabel('Search',{exact: true}).press('Enter');
        await page.getByRole('link',{name:searchvalue}).first().click();
    });
}