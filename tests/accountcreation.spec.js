import { test, expect } from '@playwright/test';
import { clear } from 'node:console';

test('account creation flow', async ({ page }) => 
    {

    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator('#userEmail').type('sameershek11233@gmail.com');
    await page.getByPlaceholder('enter your passsword').type('Sameer@11233');
    await page.locator('#login').click();
   await page.waitForLoadState('networkidle');
    const alltitiles =await page.locator('.card-body b').first().textContent();//===> we can use nth(0,1,2)
    console.log(alltitiles);


});

test.only('login/account handler', async ({ page }) =>{
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
   const username= page.locator('#username');
   const password= page.locator('#password');
   const dropdown= page.locator('select.form-control');
   const checkbox=page.locator('radiotextsty');

   
   await username.fill('Sameershek11233@gmail.com');
   await password.fill('Sameer@11233');
   await dropdown.selectOption('Teacher');

  // page.pause();

   await page.locator('.radiotextsty').last().click();
  // expect(await page.locator('#okayBtn')).toBeVisible();
   await page.locator('#okayBtn').click();
   

//     await expect(checkbox.last()).toBeChecked();

//   const isChecked = await checkbox.isChecked();
//   console.log(isChecked);

  await page.locator('#terms').click();
  await expect( page.locator('#terms')).toBeChecked();
  await page.locator('#terms').uncheck();
  expect( await page.locator('#terms').uncheck()).toBeFalsy();


})
