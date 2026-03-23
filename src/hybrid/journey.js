import { browser } from 'k6/browser';
import { users } from '../utils/csvReader.js';
import { getToken } from '../auth/oauth.js';
import { getUsers } from '../api/userApi.js';
import { uiFlow } from '../browser/flows/uiFlow.js';

export async function journey() {
  const user = users[Math.floor(Math.random() * users.length)];

  const token = getToken(user);

  const res = getUsers(token);

  const context = browser.newContext();
  const page = context.newPage();

  try {
    await uiFlow(page, 'https://test.k6.io', user, token);
    await page.goto('https://test.k6.io/my_messages.php');
  } finally {
    page.close();
    context.close();
  }
}