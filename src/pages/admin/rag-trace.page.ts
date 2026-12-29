import { type Locator, type Page } from "@playwright/test";

export class RagTracePage {
  readonly page: Page;
  readonly heading: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly refreshButton: Locator;
  readonly emptyState: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "链路追踪" });
    this.searchInput = page.getByPlaceholder("搜索 Trace Id");
    this.searchButton = page.getByRole("button", { name: "查询" });
    this.refreshButton = page.getByRole("button", { name: "刷新" });
    this.emptyState = page.getByText("暂无链路数据");
  }

  async goto() {
    await this.page.goto("/admin/traces");
  }

  async waitUntilReady() {
    await this.heading.waitFor({ state: "visible" });
  }

  async search(traceId: string) {
    await this.searchInput.fill(traceId);
    await this.searchButton.click();
  }
}
