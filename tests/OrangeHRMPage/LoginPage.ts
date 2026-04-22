import {type Page} from '@playwright/test';
import { BasePage } from './BasePage';

export class Login extends BasePage{
    constructor (page: Page){
        super(page);
    }

    private usernamefield = "#user-name";
    private passwordfield = "#password";
    private loginfield = "#login-button";

    async LoginintoOrangeHRM(username : string,password : string){
        await this.page.fill(this.usernamefield,username);
        await this.page.fill(this.passwordfield,password);
        await this.page.click(this.loginfield);
    }
}