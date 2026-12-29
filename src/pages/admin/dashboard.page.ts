import { type Locator, type Page } from "@playwright/test";

export class DashboardPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly engineBadge: Locator;
  readonly timeRange: Locator;
  readonly window24h: Locator;
  readonly window7d: Locator;
  readonly window30d: Locator;
  readonly refreshStatsButton: Locator;
  readonly trafficMetric: Locator;
  readonly trafficMessages: Locator;
  readonly trafficSessions: Locator;
  readonly trafficUsers: Locator;
  readonly detailButtons: Locator;
  readonly toolSearchInput: Locator;
  readonly loadingStatus: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "Agent 运行概览" });
    this.engineBadge = page.getByText("Agent · 自主执行");
    this.timeRange = page.getByRole("group", { name: "统计时间范围" });
    this.window24h = page.getByRole("button", { name: "24h" });
    this.window7d = page.getByRole("button", { name: "7d" });
    this.window30d = page.getByRole("button", { name: "30d" });
    this.refreshStatsButton = page.getByRole("button", { name: "刷新统计" });
    this.trafficMetric = page.getByRole("group", { name: "流量度量" });
    this.trafficMessages = page.getByRole("button", { name: "消息" });
    this.trafficSessions = page.getByRole("button", { name: "新建会话" });
    this.trafficUsers = page.getByRole("button", { name: "活跃用户" });
    this.detailButtons = page.getByRole("button", { name: "查看详情" });
    this.toolSearchInput = page.getByPlaceholder("搜索工具名称");
    this.loadingStatus = page.getByRole("status", { name: "正在加载统计" });
  }

  async goto() {
    await this.page.goto("/admin/dashboard");
  }

  async waitUntilReady() {
    await this.heading.waitFor({ state: "visible" });
  }

  async selectWindow(window: "24h" | "7d" | "30d") {
    const button = window === "24h" ? this.window24h : window === "7d" ? this.window7d : this.window30d;
    await button.click();
  }

  async refresh() {
    await this.refreshStatsButton.click();
  }
}
