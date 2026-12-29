import { type Locator, type Page } from "@playwright/test";

export class RagTraceDetailPage {
  readonly page: Page;
  readonly loadingText: Locator;
  readonly listLink: Locator;
  readonly backLink: Locator;
  readonly refreshButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.loadingText = page.getByText("加载链路详情中...");
    this.listLink = page.getByRole("link", { name: "链路追踪" });
    this.backLink = page.getByRole("link", { name: "返回列表" });
    this.refreshButton = page.getByRole("button", { name: "刷新" });
  }

  async goto(traceId: string) {
    await this.page.goto(`/admin/traces/${traceId}`);
  }

  async waitUntilReady() {
    await this.backLink.waitFor({ state: "visible" });
  }

  async backToList() {
    await this.backLink.click();
  }
}
