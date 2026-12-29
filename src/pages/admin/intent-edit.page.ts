import { type Locator, type Page } from "@playwright/test";

export class IntentEditPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly backButton: Locator;
  readonly nameInput: Locator;
  readonly levelSelect: Locator;
  readonly typeSelect: Locator;
  readonly parentSelect: Locator;
  readonly toolIdInput: Locator;
  readonly descriptionInput: Locator;
  readonly examplesInput: Locator;
  readonly rulesInput: Locator;
  readonly promptInput: Locator;
  readonly topKInput: Locator;
  readonly enabledLabel: Locator;
  readonly cancelButton: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "编辑意图节点" });
    this.backButton = page.getByRole("button", { name: "返回意图列表" });
    this.nameInput = page.getByPlaceholder("例如：OA系统");
    this.levelSelect = page.getByRole("combobox").filter({ hasText: "选择层级" });
    this.typeSelect = page.getByRole("combobox").filter({ hasText: "选择类型" });
    this.parentSelect = page.getByRole("combobox").filter({ hasText: "选择父节点" });
    this.toolIdInput = page.getByPlaceholder("例如：sales_query");
    this.descriptionInput = page.getByPlaceholder("节点语义说明与适用场景");
    this.examplesInput = page.getByPlaceholder("每行一个示例问题");
    this.rulesInput = page.getByPlaceholder("多意图场景下的规则补充");
    this.promptInput = page.getByPlaceholder("场景专属完整提示词模板");
    this.topKInput = page.getByPlaceholder("留空则使用全局 TopK");
    this.enabledLabel = page.getByText("节点启用");
    this.cancelButton = page.getByRole("button", { name: "取消" });
    this.saveButton = page.getByRole("button", { name: "保存修改" });
  }

  async goto(intentId: string) {
    await this.page.goto(`/admin/intent-list/${intentId}/edit`);
  }

  async waitUntilReady() {
    await this.heading.waitFor({ state: "visible" });
  }

  async save() {
    await this.saveButton.click();
  }

  async cancel() {
    await this.cancelButton.click();
  }
}
