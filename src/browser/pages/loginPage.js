export class LoginPage {
  constructor(page) {
    this.page = page;
  }

  async login(user) {
    await this.page.fill('input[name="username"]', user.username);
    await this.page.fill('input[name="password"]', user.password);
    await this.page.click('button[type="submit"]');
  }
}