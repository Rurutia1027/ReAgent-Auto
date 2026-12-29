import { type Locator, type Page } from "@playwright/test";

export class IngestionPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly pipelinesTab: Locator;
  readonly tasksTab: Locator;
  readonly pipelineTitle: Locator;
  readonly pipelineSearchInput: Locator;
  readonly searchButton: Locator;
  readonly refreshButton: Locator;
  readonly createPipelineButton: Locator;
  readonly taskTitle: Locator;
  readonly taskStatusFilter: Locator;
  readonly uploadButton: Locator;
  readonly createTaskButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "数据通道" });
    this.pipelinesTab = page.getByRole("button", { name: "流水线" });
    this.tasksTab = page.getByRole("button", { name: "任务" });
    this.pipelineTitle = page.getByText("通道流水线");
    this.pipelineSearchInput = page.getByPlaceholder("搜索流水线名称");
    this.searchButton = page.getByRole("button", { name: "搜索" });
    this.refreshButton = page.getByRole("button", { name: "刷新" });
    this.createPipelineButton = page.getByRole("button", { name: "新建流水线" });
    this.taskTitle = page.getByText("通道任务");
    this.taskStatusFilter = page.getByRole("combobox").filter({ hasText: "任务状态" });
    this.uploadButton = page.getByRole("button", { name: "上传文件" });
    this.createTaskButton = page.getByRole("button", { name: "新建任务" });
  }

  async gotoPipelines() {
    await this.page.goto("/admin/ingestion?tab=pipelines");
  }

  async gotoTasks() {
    await this.page.goto("/admin/ingestion?tab=tasks");
  }

  async waitUntilReady() {
    await this.heading.waitFor({ state: "visible" });
  }

  async openPipelines() {
    await this.pipelinesTab.click();
    await this.pipelineTitle.waitFor({ state: "visible" });
  }

  async openTasks() {
    await this.tasksTab.click();
    await this.createTaskButton.waitFor({ state: "visible" });
  }

  async searchPipeline(name: string) {
    await this.pipelineSearchInput.fill(name);
    await this.searchButton.click();
  }
}
