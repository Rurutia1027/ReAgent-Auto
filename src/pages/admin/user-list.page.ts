import { type Locator, type Page } from "@playwright/test";

export class UserListPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly refreshButton: Locator;
  readonly createButton: Locator;
  readonly editButtons: Locator;
  readonly deleteButtons: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly roleSelect: Locator;
  readonly avatarInput: Locator;
  readonly saveButton: Locator;
  readonly cancelButton: Locator;
  readonly confirmDeleteTitle: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "用户管理" });
    this.searchInput = page.getByPlaceholder("搜索用户名或角色");
    this.searchButton = page.getByRole("button", { name: "搜索" });
    this.refreshButton = page.getByRole("button", { name: "刷新" });
    this.createButton = page.getByRole("button", { name: "新增用户" });
    this.editButtons = page.getByRole("button", { name: "编辑" });
    this.deleteButtons = page.getByRole("button", { name: "删除" });
    this.usernameInput = page.getByPlaceholder("请输入用户名");
    this.passwordInput = page.getByPlaceholder("设置初始密码");
    this.roleSelect = page.getByRole("combobox").filter({ hasText: "请选择角色" });
    this.avatarInput = page.getByPlaceholder("可选，填写头像 URL");
    this.saveButton = page.getByRole("button", { name: "保存" });
    this.cancelButton = page.getByRole("button", { name: "取消" });
    this.confirmDeleteTitle = page.getByRole("heading", { name: "确认删除" });
  }

  async goto() {
    await this.page.goto("/admin/users");
  }

  async waitUntilReady() {
    await this.heading.waitFor({ state: "visible" });
  }

  async search(keyword: string) {
    await this.searchInput.fill(keyword);
    await this.searchButton.click();
  }

  async openCreateDialog() {
    await this.createButton.click();
    await this.usernameInput.waitFor({ state: "visible" });
  }

  async createUser(username: string, password: string, roleLabel = "成员") {
    await this.openCreateDialog();
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.roleSelect.click();
    await this.page.getByRole("option", { name: roleLabel }).click();
    await this.saveButton.click();
  }
}
