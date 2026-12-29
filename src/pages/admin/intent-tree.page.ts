import { type Locator, type Page } from "@playwright/test";

export class IntentTreePage {
  readonly page: Page;
  readonly heading: Locator;
  readonly subtitle: Locator;
  readonly refreshButton: Locator;
  readonly createRootButton: Locator;
  readonly expandButtons: Locator;
  readonly collapseButtons: Locator;
  readonly createChildButton: Locator;
  readonly editNodeButton: Locator;
  readonly deleteNodeButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "意图树配置" });
    this.subtitle = page.getByText("配置意图层级、类型和节点关系");
    this.refreshButton = page.getByRole("button", { name: "刷新" });
    this.createRootButton = page.getByRole("button", { name: "新建根节点" });
    this.expandButtons = page.getByRole("button", { name: "展开节点" });
    this.collapseButtons = page.getByRole("button", { name: "收起节点" });
    this.createChildButton = page.getByRole("button", { name: "新建子节点" });
    this.editNodeButton = page.getByRole("button", { name: "编辑节点" });
    this.deleteNodeButton = page.getByRole("button", { name: "删除节点" });
  }

  async goto() {
    await this.page.goto("/admin/intent-tree");
  }

  async waitUntilReady() {
    await this.heading.waitFor({ state: "visible" });
  }

  async refresh() {
    await this.refreshButton.click();
  }

  async createRoot() {
    await this.createRootButton.click();
  }
}
