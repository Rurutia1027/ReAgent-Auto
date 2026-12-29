import { type Locator, type Page } from "@playwright/test";

export class BizChangeLogPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly subtitle: Locator;
  readonly bizTypeFilter: Locator;
  readonly operationFilter: Locator;
  readonly resultFilter: Locator;
  readonly bizIdInput: Locator;
  readonly operatorInput: Locator;
  readonly beginDateInput: Locator;
  readonly endDateInput: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly emptyState: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "变更审计" });
    this.subtitle = page.getByText("查看业务数据的新增、修改、删除、启用与禁用记录");
    this.bizTypeFilter = page.getByRole("combobox", { name: "业务类型筛选" });
    this.operationFilter = page.getByRole("combobox", { name: "操作类型筛选" });
    this.resultFilter = page.getByRole("combobox", { name: "结果筛选" });
    this.bizIdInput = page.getByPlaceholder("业务 ID");
    this.operatorInput = page.getByPlaceholder("操作人");
    this.beginDateInput = page.locator('input[type="date"]').nth(0);
    this.endDateInput = page.locator('input[type="date"]').nth(1);
    this.searchButton = page.getByRole("button", { name: "查询" });
    this.resetButton = page.getByRole("button", { name: "重置" });
    this.emptyState = page.getByText("暂无变更审计日志");
  }

  async goto() {
    await this.page.goto("/admin/change-logs");
  }

  async waitUntilReady() {
    await this.heading.waitFor({ state: "visible" });
  }

  async search(filters: { bizId?: string; operator?: string } = {}) {
    if (filters.bizId !== undefined) {
      await this.bizIdInput.fill(filters.bizId);
    }
    if (filters.operator !== undefined) {
      await this.operatorInput.fill(filters.operator);
    }
    await this.searchButton.click();
  }

  async reset() {
    await this.resetButton.click();
  }
}
