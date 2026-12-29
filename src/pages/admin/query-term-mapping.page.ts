import { type Locator, type Page } from "@playwright/test";

export class QueryTermMappingPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly refreshButton: Locator;
  readonly createButton: Locator;
  readonly sourceInput: Locator;
  readonly targetInput: Locator;
  readonly priorityInput: Locator;
  readonly remarkInput: Locator;
  readonly saveButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "关键词映射管理" });
    this.searchInput = page.getByPlaceholder("搜索原始词/目标词");
    this.searchButton = page.getByRole("button", { name: "搜索" });
    this.refreshButton = page.getByRole("button", { name: "刷新" });
    this.createButton = page.getByRole("button", { name: "新增映射" });
    this.sourceInput = page.getByPlaceholder("用户输入的原始关键词");
    this.targetInput = page.getByPlaceholder("归一化后的目标关键词");
    this.priorityInput = page.getByPlaceholder("数值越小优先级越高");
    this.remarkInput = page.getByPlaceholder("可选备注信息");
    this.saveButton = page.getByRole("button", { name: "保存" });
    this.cancelButton = page.getByRole("button", { name: "取消" });
  }

  async goto() {
    await this.page.goto("/admin/mappings");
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
    await this.sourceInput.waitFor({ state: "visible" });
  }
}
