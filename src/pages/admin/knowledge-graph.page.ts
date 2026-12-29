import { type Locator, type Page } from "@playwright/test";

export class KnowledgeGraphPage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly scopeButton: Locator;
  readonly resetButton: Locator;
  readonly settingsButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.getByPlaceholder("搜索实体，回车聚焦其子图...");
    this.scopeButton = page.getByTitle("按知识库 / 文档筛选");
    this.resetButton = page.getByRole("button", { name: "全图" });
    this.settingsButton = page.getByTitle("显示设置");
  }

  async goto() {
    await this.page.goto("/admin/knowledge-graph");
  }

  async waitUntilReady() {
    await this.searchInput.waitFor({ state: "visible" });
  }

  async searchEntity(name: string) {
    await this.searchInput.fill(name);
    await this.searchInput.press("Enter");
  }

  async resetGraph() {
    await this.resetButton.click();
  }
}
