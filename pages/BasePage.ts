import { Page, expect, Locator } from '@playwright/test';

export class BasePage {

    constructor(public page: Page) {}

    async click(locator: Locator) {
        await locator.click();
    }

    async type(locator: Locator, text: string) {
        await locator.fill(text);
    }

    async waitForVisible(locator: Locator) {
        await locator.waitFor({ state: 'visible' });
    }

    async waitForURLContains(value: string) {
        await expect(this.page).toHaveURL(new RegExp(value));
    }

    async waitForDetached(locator: Locator) {
        await locator.waitFor({ state: 'detached' });
    }
}