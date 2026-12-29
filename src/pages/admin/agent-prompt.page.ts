import { type Locator, type Page } from "@playwright/test";

export class AgentPromptPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly backButton: Locator;
  readonly copyDefaultButton: Locator;
  readonly revertButton: Locator;
  readonly saveButton: Locator;
  readonly promptEditor: Locator;
  readonly emptyState: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator("h1.admin-page-title");
    this.backButton = page.getByRole("button", { name: "返回列表" });
    this.copyDefaultButton = page.getByRole("button", { name: "填入默认内容" });
    this.revertButton = page.getByRole("button", { name: "撤销改动" });
    this.saveButton = page.getByRole("button", { name: "保存" });
    this.promptEditor = page.locator("textarea.agent-prompt-textarea");
    this.emptyState = page.getByText("暂无可配置的提示词");
  }

  async goto(agentId: string) {
    await this.page.goto(`/admin/agents/${agentId}`);
  }

  async waitUntilReady() {
    await this.backButton.waitFor({ state: "visible" });
  }

  async save() {
    await this.saveButton.click();
  }

  async backToList() {
    await this.backButton.click();
  }
}
