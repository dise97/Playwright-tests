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

    test('Verify logout functionality redirects to login page', async ({ page }) => {
        const mainPage = new MainPage(page);
        
        // Verify elements are visible before logout
        await mainPage.areMainPageElementsVisible();
        
        // Perform logout
        await mainPage.logout();
        
        // Verify redirection to login page after logout
        await expect(page).toHaveURL(/.*login.*/);
    });

    test('Verify navigation links are clickable and functional', async ({ page }) => {
        const mainPage = new MainPage(page);
        
        // Test Home button
        await mainPage.click(mainPage.homeButton);
        await mainPage.waitForURLContains('https://practicetestautomation.com/');
        
        // Test Practice button
        await mainPage.click(mainPage.practiceButton);
        await mainPage.waitForURLContains('practice');
        
        // Navigate back to main page
        await mainPage.goto();
        
        // Test Courses button
        await mainPage.click(mainPage.coursesButton);
        await mainPage.waitForURLContains('courses');
        
        // Navigate back to main page
        await mainPage.goto();
        
        // Test Blog button
        await mainPage.click(mainPage.blogButton);
        await mainPage.waitForURLContains('blog');
        
        // Navigate back to main page
        await mainPage.goto();
        
        // Test Contact button
        await mainPage.click(mainPage.contactButton);
        await mainPage.waitForURLContains('contact');
    });

    test('Verify welcome message contains correct username', async ({ page }) => {
        const mainPage = new MainPage(page);
        
        // Verify the welcome message is visible
        await mainPage.waitForVisible(mainPage.welcomeMessage);
        
        // Verify the message contains the correct elements
        await expect(mainPage.welcomeMessage).toContainText('Congratulations student. You successfully logged in!');
    });
});