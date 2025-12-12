import { expect, type Page } from '@playwright/test';
import type { MainPage } from '../pages/MainPage';

// ------------------------
// Login / Auth assertions
// ------------------------
export async function assertLoginSucceeded(page: Page) {
  await expect(page).toHaveURL(/.*logged-in-successfully.*/);
  await expect(page).toHaveTitle(/.*Logged In Successfully.*/);
}

export async function assertLoginFailedWithMessage(page: Page, expectedError: string) {
  await expect(page.locator('div#error')).toHaveText(expectedError);
}

export async function assertOnLoginPage(page: Page) {
  await expect(page).toHaveURL(/.*practice-test-login.*/);
  await expect(page.getByRole('heading', { name: 'Test Login' })).toBeVisible();
}

// ------------------------
// Main page assertions
// ------------------------
export async function assertMainPageIsReady(mainPage: MainPage) {
  await expect(mainPage.mainPageImage).toBeVisible();
  await expect(mainPage.homeButton).toBeVisible();
  await expect(mainPage.practiceButton).toBeVisible();
  await expect(mainPage.coursesButton).toBeVisible();
  await expect(mainPage.blogButton).toBeVisible();
  await expect(mainPage.contactButton).toBeVisible();
  await expect(mainPage.loginMessage).toBeVisible();
  await expect(mainPage.welcomeMessage).toBeVisible();
  await expect(mainPage.logoutButton).toBeVisible();
}

export async function assertWelcomeMessageContains(mainPage: MainPage) {
  await expect(mainPage.welcomeMessage).toContainText('Congratulations student. You successfully logged in!');
}