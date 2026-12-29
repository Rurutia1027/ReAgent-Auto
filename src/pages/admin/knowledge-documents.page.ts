import { type Locator, type Page } from "@playwright/test";

export class KnowledgeDocumentsPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly backButton: Locator;
  readonly uploadButton: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly statusFilter: Locator;
  readonly refreshButton: Locator;
  readonly moreButtons: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "文档管理" });
    this.backButton = page.getByRole("button", { name: "返回知识库" });
    this.uploadButton = page.getByRole("button", { name: "上传文档" });
    this.searchInput = page.getByPlaceholder("搜索文档名称");
    this.searchButton = page.getByRole("button", { name: "搜索" });
    this.statusFilter = page.getByRole("combobox").filter({ hasText: "状态" });
    this.refreshButton = page.getByRole("button", { name: "刷新" });
    this.moreButtons = page.getByTitle("更多");
  }

  async goto(kbId: string) {
    await this.page.goto(`/admin/knowledge/${kbId}`);
  }

  async waitUntilReady() {
    await this.heading.waitFor({ state: "visible" });
  }

  async search(name: string) {
    await this.searchInput.fill(name);
    await this.searchButton.click();
  }

  async openUploadDialog() {
    await this.uploadButton.click();
  }

  async backToKnowledgeList() {
    await this.backButton.click();
  }
}
