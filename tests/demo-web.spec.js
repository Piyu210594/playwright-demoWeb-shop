import {test,expect} from '@playwright/test';

test("verify page title",async({page})=>{
    const url='https://demowebshop.tricentis.com/';
    await page.goto(url);
    await expect(page).toHaveTitle(/Demo Web/);

});

//Register links
test("verify register, login, shopping, wishlist links",async({page})=>{
   const registerLink=page.locator('a.ico-register');
    await expect(registerLink).toBeVisible();
    await expect(registerLink).toHaveText('Register');

    //Login link
//const loginLink=page.locator('a.ico-login');

const loginLink=page.getByRole('link',{name:'Log in'});
await expect(loginLink).toBeVisible();
await expect(loginLink).toHaveText('Log in');
});


