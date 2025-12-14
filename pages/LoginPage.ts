import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    // Locatori specifični za Login stranicu
    usernameInput = this.page.locator('#username');
    passwordInput = this.page.locator('#password');
    submitButton = this.page.locator('#submit');
    errorMessage = this.page.locator('#error');

    async goto() {
        await this.page.goto('/practice-test-login/', { waitUntil: 'domcontentloaded' });
  }

    //Before BasePage.ts refactoring//
    /*
    async login(username: string, password: string) {
        await this.page.locator('#username').fill(username);
        await this.page.locator('#password').fill(password);
        await this.page.locator('#submit').click();
    }
     */

    async login(username: string, password: string) {
        await this.type(this.usernameInput, username);
        await this.type(this.passwordInput, password);
        await this.click(this.submitButton);

    }
}