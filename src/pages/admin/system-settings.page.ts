import { type Locator, type Page } from "@playwright/test";

export class SystemSettingsPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly subtitle: Locator;
  readonly refreshButton: Locator;
  readonly architectureSection: Locator;
  readonly engineCard: Locator;
  readonly vectorCard: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "系统配置" });
    this.subtitle = page.getByText("当前进程配置的只读视图，包含配置文件与启动参数；修改后需重启服务");
    this.refreshButton = page.getByRole("button", { name: "刷新" });
    this.architectureSection = page.getByText("架构选型");
    this.engineCard = page.getByText("执行引擎");
    this.vectorCard = page.getByText("向量库");
  }

  async goto() {
    await this.page.goto("/admin/settings");
  }

  async waitUntilReady() {
    await this.heading.waitFor({ state: "visible" });
  }

  async refresh() {
    await this.refreshButton.click();
  }
}
