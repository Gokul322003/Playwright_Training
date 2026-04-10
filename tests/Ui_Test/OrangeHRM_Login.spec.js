import { test, expect } from '@playwright/test';

// test('test', async ({ page }) => {
//   await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
// //   await page.getByRole('textbox', { name: 'Username' }).click();
//   await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
// //   await page.getByRole('textbox', { name: 'Password' }).click();
//   await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
//   await page.getByRole('button', { name: 'Login' }).click();
//   await expect(page.getByRole('heading')).toHaveText('Dashboard');
//    await page.getByRole('banner').getByRole('img', { name: 'profile picture' }).click();
//   await page.getByRole('menuitem', { name: 'Logout' }).click();
//   await expect(page.getByRole('heading')).toHaveText('Login');
// });




// test('test', async ({ page }) => {
//   await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
//   await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
//   await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
//   await page.getByRole('button', { name: 'Login' }).click();
//   await expect(page.getByRole('heading')).toHaveText('Dashboard');
//   await page.getByText('Admin').click();
//   await page.getByRole('button', { name: 'Add' }).click();
//   await page.locator('form i').nth(0).click();
//   await page.getByRole('option', { name: 'Admin' }).click();
//   await page.locator('form i').nth(1).click();
//   await page.getByRole('option', { name: 'Enabled' }).click();
//   await page.getByPlaceholder('Type for hints...').fill('a');
//   await page.waitForTimeout(5000);
//   await page.getByRole('option').nth(1).click();
//   await page.getByRole('textbox').nth(2).fill('Tony Stark')
// //   await page.locator('input[type="password"]').fill('Passcode');
//   await page.getByRole('textbox').nth(3).fill('Passcode')
//   await page.getByRole('textbox').nth(4).fill('Passcode')


//   await page.waitForTimeout(4000);
// });







// import { readFileSync } from 'fs';

// // Reads the JSON file and saves it  
// let objects = readFileSync('./tests/TestData/Orange_HRM_Login.json')
// const users = JSON.parse(objects);

// for (const record of users) {
//   test(`OrangeHRM Login: ${record.uname} - ${record.Password}`, async ({ page }) => {
//     await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
//     await page.getByRole('textbox', { name: 'Username' }).fill(record.uname);
//     await page.getByRole('textbox', { name: 'Password' }).fill(record.Password);
//     await page.getByRole('button', { name: 'Login' }).click();
//     //await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
//     await expect(page.getByRole('heading', { name: 'Dashboard' })).toContainText(record.Exp_Result);  
   
// });
// }