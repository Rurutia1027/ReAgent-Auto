import { type Locator, type Page } from "@playwright/test";

export class KnowledgeChunksPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly backButton: Locator;
  readonly createButton: Locator;
  readonly enabledFilter: Locator;
  readonly refreshButton: Locator;
  readonly batchEnableButton: Locator;
  readonly batchDisableButton: Locator;
  readonly indexInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "分块管理" });
    this.backButton = page.getByRole("button", { name: "返回文档" });
    this.createButton = page.getByRole("button", { name: "新建分块" });
    this.enabledFilter = page.getByRole("combobox").filter({ hasText: "启用状态" });
    this.refreshButton = page.getByRole("button", { name: "刷新" });
    this.batchEnableButton = page.getByRole("button", { name: "批量启用" });
    this.batchDisableButton = page.getByRole("button", { name: "批量禁用" });
    this.indexInput = page.getByPlaceholder("0、1...");
  }

  async goto(kbId: string, docId: string) {
    await this.page.goto(`/admin/knowledge/${kbId}/docs/${docId}`);
  }

  async waitUntilReady() {
    await this.heading.waitFor({ state: "visible" });
  }

  async refresh() {
    await this.refreshButton.click();
  }

  async backToDocuments() {
    await this.backButton.click();
  }
}
