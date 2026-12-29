import { type Locator, type Page } from "@playwright/test";

export class AgentSkillEditPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly backButton: Locator;
  readonly saveButton: Locator;
  readonly nameInput: Locator;
  readonly codeInput: Locator;
  readonly sceneInput: Locator;
  readonly contentHeading: Locator;
  readonly contentEditor: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator("h1.admin-page-title");
    this.backButton = page.getByRole("button", { name: "返回列表" });
    this.saveButton = page.getByRole("button", { name: "保存" });
    this.nameInput = page.getByPlaceholder("如：请假办理");
    this.codeInput = page.getByPlaceholder("如：leave_apply");
    this.sceneInput = page.getByPlaceholder("如：员工要提交请假申请时用这个技能；只查假期余额不必加载，直接用 leave_query");
    this.contentHeading = page.getByRole("heading", { name: "技能正文" });
    this.contentEditor = page.locator("textarea.agent-skill-textarea");
  }

  async goto(skillId: string) {
    await this.page.goto(`/admin/agent-skills/${skillId}`);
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
