import {test, page} from '@playwright/test'
import { link } from 'node:fs';

test('Demo Web Ship @Smoke', async   ({page})=>{

    await page.goto('https://demowebshop.tricentis.com/');
    await page.getByRole('link', {name: 'Log in'}).click();
    await page.getByRole('textbox', {name: 'Email'}).fill('stark@123.com');
    await page.getByRole('textbox', {name: 'Password'}).fill('Passcode');
    await page.getByRole('button', {name: 'Log in'}).click();
    await page.getByRole('link', {name: 'stark@123.com'}).isVisible()
    await page.waitForTimeout(5000);
})