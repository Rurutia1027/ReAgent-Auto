import { type Locator, type Page } from "@playwright/test";

export class LoginPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly subtitle: Locator;
  readonly usernameLabel: Locator;
  readonly passwordLabel: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly togglePasswordButton: Locator;
  readonly rememberCheckbox: Locator;
  readonly adminHint: Locator;
  readonly submitButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByText("欢迎回来");
    this.subtitle = page.getByText("登录后继续你的检索增强对话。");
    this.usernameLabel = page.getByText("用户名", { exact: true });
    this.passwordLabel = page.getByText("密码", { exact: true });
    this.usernameInput = page.getByRole("textbox", { name: "请输入用户名" });
    this.passwordInput = page.getByRole("textbox", { name: "请输入密码" });
    this.togglePasswordButton = page.getByRole("button", { name: "显示或隐藏密码" });
    this.rememberCheckbox = page.getByRole("checkbox", { name: "记住我" });
    this.adminHint = page.getByText("账号由管理员初始化");
    this.submitButton = page.getByRole("button", { name: "登录" });
    this.errorMessage = page.locator("form p");
  }

  async goto() {
    await this.page.goto("/login");
  }

  async fillUsername(username: string) {
    await this.usernameInput.fill(username);
  }

  async fillPassword(password: string) {
    await this.passwordInput.fill(password);
  }

  async clearCredentials() {
    await this.usernameInput.fill("");
    await this.passwordInput.fill("");
  }

  async togglePasswordVisibility() {
    await this.togglePasswordButton.click();
  }

  async setRememberMe(remember: boolean) {
    const checked = await this.rememberCheckbox.isChecked();
    if (checked !== remember) {
      await this.rememberCheckbox.click();
    }
  }

  async submit() {
    await this.submitButton.click();
  }

  async login(username: string, password: string) {
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.submit();
  }
}
