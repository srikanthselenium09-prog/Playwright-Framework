import {type Page} from '@playwright/test';

export class BasePage{

    protected page : Page;
    constructor(page : Page){
        this.page = page;
    }

    async navigatetoURL(url:string){
    await this.page.goto(url);
    }
   
    async waitForPageLoad(){
        await this.page.waitForLoadState('load');
    }
}