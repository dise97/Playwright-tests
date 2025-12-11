import { test as base, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

type Fixtures = {
  loggedInPage: Page;
  freshPage: Page;
};

export const test = base.extend<Fixtures>({
  loggedInPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);

    // Preduvjet: korisnik je ulogovan
    await loginPage.goto();
    await loginPage.login('student', 'Password123');
    await page.waitForURL(/.*logged-in-successfully.*/);
    await expect(page).toHaveTitle(/.*Logged In Successfully.*/);

    // Predaj "ulogovan page" testu
    await use(page);

    // Ovdje bi išao eventualni teardown za ovaj fixture (ako treba)
  },

  freshPage: async ({ browser }, use) => {
    // 1. Napravi potpuno novi kontekst (čist, bez cache-a)
    const context = await browser.newContext();

    // 2. Otvori novi svježi tab
    const page = await context.newPage();

    // 3. Vrati ga testu
    await use(page);

    // 4. Očisti sve nakon testa
    await context.close();
  },
});

// Re-exportujemo expect da ga koristiš isto kao do sada
export { expect };
