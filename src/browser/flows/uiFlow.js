import { LoginPage } from '../pages/loginPage.js';

export async function uiFlow(page, baseUrl, user, token) {
  await page.addInitScript((token) => {
    localStorage.setItem('token', token);
  }, token);

  await page.goto(baseUrl);

  const loginPage = new LoginPage(page);
  await loginPage.login(user);

  await page.waitForSelector('body');
}