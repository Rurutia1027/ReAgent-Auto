import { type Locator, type Page } from "@playwright/test";

export class AgentSkillPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly refreshButton: Locator;
  readonly createButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "技能管理" });
    this.searchInput = page.getByPlaceholder("搜索技能名称/标识/场景");
    this.searchButton = page.getByRole("button", { name: "搜索" });
    this.refreshButton = page.getByRole("button", { name: "刷新" });
    this.createButton = page.getByRole("button", { name: "新建技能" });
  }

  async goto() {
    await this.page.goto("/admin/agent-skills");
  }

  async waitUntilReady() {
    await this.heading.waitFor({ state: "visible" });
  }

  async search(keyword: string) {
    await this.searchInput.fill(keyword);
    await this.searchButton.click();
  }

  async refresh() {
    await this.refreshButton.click();
  }

  async create() {
    await this.createButton.click();
  }
}
