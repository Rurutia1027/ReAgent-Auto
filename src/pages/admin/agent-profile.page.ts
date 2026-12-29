import { type Locator, type Page } from "@playwright/test";

export class AgentProfilePage {
  readonly page: Page;
  readonly heading: Locator;
  readonly refreshButton: Locator;
  readonly createButton: Locator;
  readonly promptButtons: Locator;
  readonly activateButtons: Locator;
  readonly moreActions: Locator;
  readonly nameInput: Locator;
  readonly descriptionInput: Locator;
  readonly saveButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "智能体管理" });
    this.refreshButton = page.getByRole("button", { name: "刷新" });
    this.createButton = page.getByRole("button", { name: "新建智能体" });
    this.promptButtons = page.getByRole("button", { name: "配置提示词" });
    this.activateButtons = page.getByRole("button", { name: "设为生效" });
    this.moreActions = page.getByRole("button", { name: "更多操作" });
    this.nameInput = page.getByPlaceholder("如：智能客服 / 购物助手");
    this.descriptionInput = page.getByPlaceholder("这个智能体面向什么场景");
    this.saveButton = page.getByRole("button", { name: "保存" });
    this.cancelButton = page.getByRole("button", { name: "取消" });
  }

  async goto() {
    await this.page.goto("/admin/agents");
  }

  async waitUntilReady() {
    await this.heading.waitFor({ state: "visible" });
  }

  async refresh() {
    await this.refreshButton.click();
  }

  async openCreateDialog() {
    await this.createButton.click();
    await this.nameInput.waitFor({ state: "visible" });
  }

  async openFirstPrompt() {
    await this.promptButtons.first().click();
  }
}
