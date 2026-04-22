import { test, expect } from '@playwright/test';
import path from 'path';
import {readExcelFile} from '../../src/Utils/ExcelHelper';
import { fileURLToPath } from "url";

const filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(filename);
const filepath = path.join(__dirname,"../../test_data/Dev/QA/TestData.xlsx");
const records = readExcelFile(filepath);

    test('Data Driven and Environmental variables', async ({ page }) => {

        for(const record of records){
            if(!process.env.BASE_URL){
        throw new Error('Base_URL not Identified');
    }
    await page.goto(process.env.BASE_URL!);
    await page.getByRole('textbox', { name: 'username' }).click();
    await page.getByRole('textbox', { name: 'username' }).fill(process.env.USER_NAME!);
    await page.getByRole('textbox', { name: 'password' }).click();
    await page.getByRole('textbox', { name: 'password' }).fill(process.env.PASSWORD!);
    await page.getByRole('button', { name: 'Login' }).click();
    await page.locator("//span[text()='Admin']").click();
    await page.locator('[class="oxd-icon bi-plus oxd-button-icon"]').click();
    await page.locator("(//div[@class='oxd-select-text--after'])[1]").click();
    await page.locator("(//span[text()='Admin'])[2]").click();
    await page.getByPlaceholder('Type for hints...').click();
    await page.getByPlaceholder('Type for hints...').fill(record.Employee_Name);
    await page.locator("(//div[@class='oxd-select-text--after'])[2]").click();
    await page.getByText('Enabled').click();
    await page.locator("//label[text()='Username']/following::input[1]").click();
    await page.locator("//label[text()='Username']/following::input[1]").fill(record.Name);
    await page.locator("(//input[@type='password'])[1]").click();
    await page.locator("(//input[@type='password'])[1]").fill(record.Password);
    await page.locator("(//input[@type='password'])[2]").click();
    await page.locator("(//input[@type='password'])[1]").fill(record.Confirm_Password);
    break;
    

}

});





