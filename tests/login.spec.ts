import {test, expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login Tests', () => {

    let loginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.goto();
    });

    test('Test login functionality', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.login('student', 'Password123');

        await expect(page).toHaveURL(/.*logged-in-successfully.*/);
        await expect(page).toHaveTitle(/.*Logged In Successfully.*/);
    });

    test('Test false login functionality', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.login('adis', '12345');

        await expect(page.locator('div#error')).toHaveText('Your username is invalid!');
    });

    test.afterEach(async ({ page }, testInfo) => {
        if (testInfo.status !== 'failed') {
            await page.screenshot({ path: `screenshots/${testInfo.title}.png`})
        }
    });

});