import { type Locator, type Page } from "@playwright/test";

export class ChangeLogsPage {
  readonly page: Page;
  readonly backToChatButton: Locator;
  readonly chatLinkButton: Locator;
  readonly brand: Locator;
  readonly shellSubtitle: Locator;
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
  readonly detailButtons: Locator;
  readonly contextButtons: Locator;
  readonly firstPageButton: Locator;
  readonly prevPageButton: Locator;
  readonly nextPageButton: Locator;
  readonly lastPageButton: Locator;
  readonly pageSizeTrigger: Locator;
  readonly emptyState: Locator;

  constructor(page: Page) {
    this.page = page;
    this.backToChatButton = page.getByRole("button", { name: "返回聊天" });
    this.chatLinkButton = page.getByRole("button", { name: "对话" });
    this.brand = page.getByText("Ragent AI");
    this.shellSubtitle = page.getByText("业务变更审计");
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
    this.detailButtons = page.getByRole("button", { name: "详情" });
    this.contextButtons = page.getByRole("button", { name: "上下文" });
    this.firstPageButton = page.getByRole("button", { name: "首页" });
    this.prevPageButton = page.getByRole("button", { name: "上一页" });
    this.nextPageButton = page.getByRole("button", { name: "下一页" });
    this.lastPageButton = page.getByRole("button", { name: "末页" });
    this.pageSizeTrigger = page.getByRole("combobox").filter({ hasText: "条" });
    this.emptyState = page.getByText("暂无变更审计日志");
  }

  async goto() {
    await this.page.goto("/change-logs");
  }

  async waitUntilReady() {
    await this.heading.waitFor({ state: "visible" });
  }

  async selectBizType(label: string) {
    await this.bizTypeFilter.click();
    await this.page.getByRole("option", { name: label }).click();
  }

  async selectOperation(label: string) {
    await this.operationFilter.click();
    await this.page.getByRole("option", { name: label }).click();
  }

  async selectResult(label: string) {
    await this.resultFilter.click();
    await this.page.getByRole("option", { name: label }).click();
  }

  async search(filters: { bizId?: string; operator?: string; begin?: string; end?: string } = {}) {
    if (filters.bizId !== undefined) {
      await this.bizIdInput.fill(filters.bizId);
    }
    if (filters.operator !== undefined) {
      await this.operatorInput.fill(filters.operator);
    }
    if (filters.begin !== undefined) {
      await this.beginDateInput.fill(filters.begin);
    }
    if (filters.end !== undefined) {
      await this.endDateInput.fill(filters.end);
    }
    await this.searchButton.click();
  }

  async reset() {
    await this.resetButton.click();
  }

  async openFirstDetail() {
    await this.detailButtons.first().click();
  }

  async backToChat() {
    await this.backToChatButton.click();
  }
}
