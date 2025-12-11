//here I will import ./fixtures rather than @playwright/test
import { test, expect } from './fixtures';
//import { LoginPage } from '../pages/LoginPage';
import { MainPage } from '../pages/MainPage';

test.describe('Main page tests', () => {
    
    test('Verify Main Page elements are visible after login', async ({ loggedInPage }) => {
        const mainPage = new MainPage(loggedInPage);
        await mainPage.areMainPageElementsVisible();
    });

    test('Verify logout functionality redirects to login page', async ({ loggedInPage, freshPage }) => {
        const mainPage = new MainPage(loggedInPage);
        
        // Verify elements are visible before logout
        await mainPage.areMainPageElementsVisible();
        
        // Perform logout
        await mainPage.logout();
        
        // Verify redirection to login page after logout
        await expect(loggedInPage).toHaveURL(/.*practice-test-login.*/);
        

/*************** This test would be good if page is real and really cares about the security ***************/
        //await freshPage.goto('/logged-in-successfully/');

        //await expect(freshPage).toHaveURL(/.*practice-test-login.*/);
/***************                                                       ***************/
    });

    test('Verify navigation links are clickable and functional', async ({ loggedInPage }) => {
        const mainPage = new MainPage(loggedInPage);
        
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

    test('Verify welcome message contains correct username', async ({ loggedInPage }) => {
        const mainPage = new MainPage(loggedInPage);
        
        // Verify the welcome message is visible
        await mainPage.waitForVisible(mainPage.welcomeMessage);
        
        // Verify the message contains the correct elements
        await expect(mainPage.welcomeMessage).toContainText('Congratulations student. You successfully logged in!');
    });
});