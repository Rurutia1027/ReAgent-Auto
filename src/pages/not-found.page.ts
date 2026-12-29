import { type Locator, type Page } from "@playwright/test";

export class NotFoundPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly description: Locator;
  readonly backToChatLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByText("页面不存在", { exact: true });
    this.description = page.getByText("你访问的页面不存在。");
    this.backToChatLink = page.getByRole("link", { name: "返回聊天" });
  }

  async goto(path = "/this-path-go-to-not-found") {
    await this.page.goto(path);
  }

  async waitUntilReady() {
    await this.heading.waitFor({ state: "visible" });
  }

  async backToChat() {
    await this.backToChatLink.click();
  }
}
