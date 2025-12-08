import {test, expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { MainPage } from '../pages/MainPage';

test.describe('Main page tests', () => {
    
    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page)

        await loginPage.goto();
        await loginPage.login('student', 'Password123');

        await expect(page).toHaveURL(/.*logged-in-successfully.*/);
        await expect(page).toHaveTitle(/.*Logged In Successfully.*/);
    })
    
    test('Verify Main Page elements are visible after login', async ({ page }) => {
        const mainPage = new MainPage(page);
        await mainPage.areMainPageElementsVisible();
    });
});