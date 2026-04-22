# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: LoginOrangeHRMHomePage.spec.ts >> User should be able to login
- Location: tests\LoginOrangeHRMHomePage.spec.ts:6:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login", waiting until "load"

```

# Test source

```ts
  1  | import {type Page} from '@playwright/test';
  2  | 
  3  | export class BasePage{
  4  | 
  5  |     protected page : Page;
  6  |     constructor(page : Page){
  7  |         this.page = page;
  8  |     }
  9  | 
  10 |     async navigatetoURL(url:string){
> 11 |     await this.page.goto(url);
     |                     ^ Error: page.goto: Test timeout of 30000ms exceeded.
  12 |     }
  13 |    
  14 |     async waitForPageLoad(){
  15 |         await this.page.waitForLoadState('load');
  16 |     }
  17 | }
```