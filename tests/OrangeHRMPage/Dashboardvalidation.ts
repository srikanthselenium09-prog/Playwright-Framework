import {type Page} from '@playwright/test';
import { BasePage } from './BasePage';
import { error } from 'node:console';

export class Dashboardvalidations extends BasePage{
    constructor(page : Page){
        super(page);  
    }

    private producttitle = ".title";
    private swaglogo = ".app_logo";
    private itemnames = ".inventory_item_name ";
    private description = ".inventory_item_desc";
    private pricevalue = ".inventory_item_price";


    async dashboardtextvalidation() : Promise<boolean>
    {
        return await this.page.locator(this.producttitle).isVisible();
    }
    async orangelogovalidation() :Promise<boolean>
    {
        return await this.page.locator(this.swaglogo).isVisible();
    }
    async listofmenuitems()
    {
      const totalmenuitems = await this.page.locator(this.itemnames).count();
      console.log(`Total number of menu items : ${totalmenuitems}`);
      for(let i=0;i<totalmenuitems;i++){
        const textvalue = await this.page.locator(this.itemnames).nth(i).innerText();
        console.log(`Innter text value of ${i+1} is : ${textvalue}`);
        const descriptionvalue = await this.page.locator(this.description).nth(i).innerText();
        console.log(`Innter text value of ${i+1} is : ${descriptionvalue}`);
        if(!descriptionvalue){
            throw new Error("Unable to see the Description value");
        }
        const price = await this.page.locator(this.pricevalue).nth(i).innerText();
        console.log(`Innter text value of ${i+1} is : ${price}`);
      }
    }
        

    

}