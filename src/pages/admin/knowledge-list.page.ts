import { type Locator, type Page } from "@playwright/test";

export class KnowledgeListPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly subtitle: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly refreshButton: Locator;
  readonly createButton: Locator;
  readonly editButtons: Locator;
  readonly deleteButtons: Locator;
  readonly confirmDeleteTitle: Locator;
  readonly cancelButton: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "知识库管理" });
    this.subtitle = page.getByText("管理所有知识库及其文档");
    this.searchInput = page.getByPlaceholder("搜索知识库名称");
    this.searchButton = page.getByRole("button", { name: "搜索" });
    this.refreshButton = page.getByRole("button", { name: "刷新" });
    this.createButton = page.getByRole("button", { name: "新建知识库" });
    this.editButtons = page.getByRole("button", { name: "编辑" });
    this.deleteButtons = page.getByRole("button", { name: "删除" });
    this.confirmDeleteTitle = page.getByRole("heading", { name: "确认删除" });
    this.cancelButton = page.getByRole("button", { name: "取消" });
    this.saveButton = page.getByRole("button", { name: "保存" });
  }

  async goto() {
    await this.page.goto("/admin/knowledge");
  }

  async waitUntilReady() {
    await this.heading.waitFor({ state: "visible" });
  }

  async search(name: string) {
    await this.searchInput.fill(name);
    await this.searchButton.click();
  }

  async refresh() {
    await this.refreshButton.click();
  }

  async openCreateDialog() {
    await this.createButton.click();
  }

  async openFirstKnowledge() {
    await this.page.getByRole("row").nth(1).click();
  }
}
