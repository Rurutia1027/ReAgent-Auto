import { type Locator, type Page } from "@playwright/test";

export class SampleQuestionPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly refreshButton: Locator;
  readonly createButton: Locator;
  readonly titleInput: Locator;
  readonly descriptionInput: Locator;
  readonly questionInput: Locator;
  readonly saveButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "示例问题管理" });
    this.searchInput = page.getByPlaceholder("搜索标题/描述/问题");
    this.searchButton = page.getByRole("button", { name: "搜索" });
    this.refreshButton = page.getByRole("button", { name: "刷新" });
    this.createButton = page.getByRole("button", { name: "新增示例" });
    this.titleInput = page.getByPlaceholder("例如：任务拆解");
    this.descriptionInput = page.getByPlaceholder("例如：把目标拆成可执行步骤与优先级");
    this.questionInput = page.getByPlaceholder("请输入示例问题内容");
    this.saveButton = page.getByRole("button", { name: "保存" });
    this.cancelButton = page.getByRole("button", { name: "取消" });
  }

  async goto() {
    await this.page.goto("/admin/sample-questions");
  }

  async waitUntilReady() {
    await this.heading.waitFor({ state: "visible" });
  }

  async search(keyword: string) {
    await this.searchInput.fill(keyword);
    await this.searchButton.click();
  }

  async openCreateDialog() {
    await this.createButton.click();
    await this.titleInput.waitFor({ state: "visible" });
  }
}
