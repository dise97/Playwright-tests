import {test, expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

type LoginScenario = {
  name: string;
  username: string;
  password: string;
  shouldSucceed: boolean;
  expectedError?: string;
};

const loginScenarios: LoginScenario[] = [
  {
    name: 'valid credentials',
    username: 'student',
    password: 'Password123',
    shouldSucceed: true
  },
  {
    name: 'invalid username',
    username: 'adis',
    password: '12345',
    shouldSucceed: false,
    expectedError: 'Your username is invalid!'
  },
  {
    name: 'invalid password',
    username: 'student',
    password: 'wrongPass',
    shouldSucceed: false,
    expectedError: 'Your password is invalid!'
  }
];

test.describe('Login Tests', () => {

    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.goto();
    });

    for (const scenario of loginScenarios) {

    test(`Login – ${scenario.name}`, async ({ page }) => {
      await loginPage.login(scenario.username, scenario.password);

      if (scenario.shouldSucceed) {
        await expect(page).toHaveURL(/.*logged-in-successfully.*/);
        await expect(page).toHaveTitle(/.*Logged In Successfully.*/);
      } else {
        await expect(page.locator('div#error')).toHaveText(
          scenario.expectedError!
        );
      }
    });

  }

    test.afterEach(async ({ page }, testInfo) => {
        if (testInfo.status === 'failed') {
            await page.screenshot({ path: `screenshots/${testInfo.title}.png`})
        }
    });

});