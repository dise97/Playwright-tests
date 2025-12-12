import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class MainPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    //Locators specific to MainPage
    mainPageImage = this.page.getByRole('img', { name: 'Practice Test Automation' });
    homeButton = this.page.getByRole('link', { name: 'Home' });
    practiceButton = this.page.getByRole('link', { name: 'Practice', exact: true});
    coursesButton = this.page.getByRole('link', { name: 'Courses' });
    blogButton = this.page.getByRole('link', { name: 'Blog' });
    contactButton = this.page.getByRole('link', { name: 'Contact' });
    loginMessage = this.page.getByRole('heading', {name: 'Logged In Successfully'});
    welcomeMessage = this.page.getByText('Congratulations student. You successfully logged in!');
    logoutButton = this.page.getByRole('link', { name: 'Log out' });

    async goto() {
        await this.page.goto('/logged-in-successfully/');
    }

    async logout() {
        await this.click(this.logoutButton);
    }
    
    async areMainPageElementsNotVisible() {
        await this.waitForDetached(this.mainPageImage);
        await this.waitForDetached(this.homeButton);
        await this.waitForDetached(this.practiceButton);
        await this.waitForDetached(this.coursesButton);
        await this.waitForDetached(this.blogButton);
        await this.waitForDetached(this.contactButton);
        await this.waitForDetached(this.loginMessage);
        await this.waitForDetached(this.welcomeMessage);
        await this.waitForDetached(this.logoutButton);
    }
}