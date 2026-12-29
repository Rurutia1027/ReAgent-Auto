import { type Locator, type Page } from "@playwright/test";

export class IntentListPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly searchInput: Locator;
  readonly levelFilter: Locator;
  readonly typeFilter: Locator;
  readonly statusFilter: Locator;
  readonly parentFilter: Locator;
  readonly refreshButton: Locator;
  readonly clearFiltersButton: Locator;
  readonly selectAllCheckbox: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "意图列表" });
    this.searchInput = page.getByRole("textbox", { name: "搜索意图名称或ID" });
    this.levelFilter = page.getByRole("combobox", { name: "层级筛选" });
    this.typeFilter = page.getByRole("combobox", { name: "类型筛选" });
    this.statusFilter = page.getByRole("combobox", { name: "状态筛选" });
    this.parentFilter = page.getByRole("combobox", { name: "父节点筛选" });
    this.refreshButton = page.getByRole("button", { name: "刷新" });
    this.clearFiltersButton = page.getByRole("button", { name: "清空筛选" });
    this.selectAllCheckbox = page.getByRole("checkbox", { name: "全选当前页" });
  }

  async goto() {
    await this.page.goto("/admin/intent-list");
  }

  async waitUntilReady() {
    await this.heading.waitFor({ state: "visible" });
  }

  async search(keyword: string) {
    await this.searchInput.fill(keyword);
  }

  async clearFilters() {
    await this.clearFiltersButton.click();
  }
}
