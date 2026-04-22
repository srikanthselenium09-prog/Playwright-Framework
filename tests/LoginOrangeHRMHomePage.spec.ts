import { test, expect } from '@playwright/test';
import { Login } from './OrangeHRMPage/LoginPage';
import { env } from 'node:process';
import { Dashboardvalidations } from './OrangeHRMPage/Dashboardvalidation';

test('User should be able to login', async ({ page }) => {
    const login = new Login(page);
    const dashboard = new Dashboardvalidations(page);
    await login.navigatetoURL(process.env.BASE_URL!);
    await login.waitForPageLoad();
    await page.waitForTimeout(6000);
    await login.LoginintoOrangeHRM(process.env.USER_NAME!, process.env.PASSWORD!);
    const dashboardvalidtion = dashboard.dashboardtextvalidation();
    expect(dashboardvalidtion).toBeTruthy();
    console.log("Dashboard logo is visibile");
    const logovalidation = dashboard.orangelogovalidation();
    expect(logovalidation).toBeTruthy();
    console.log("OrangeHRM Logo is visibile");
    await dashboard.listofmenuitems();
})