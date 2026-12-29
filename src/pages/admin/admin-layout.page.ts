import { type Locator, type Page } from "@playwright/test";

export class AdminLayoutPage {
  readonly page: Page;
  readonly brand: Locator;
  readonly subtitle: Locator;
  readonly dashboardLink: Locator;
  readonly agentsLink: Locator;
  readonly skillsLink: Locator;
  readonly knowledgeLink: Locator;
  readonly knowledgeGraphLink: Locator;
  readonly intentGroupButton: Locator;
  readonly intentTreeLink: Locator;
  readonly intentListLink: Locator;
  readonly ingestionGroupButton: Locator;
  readonly pipelineLink: Locator;
  readonly pipelineTaskLink: Locator;
  readonly mappingsLink: Locator;
  readonly tracesLink: Locator;
  readonly changeLogsLink: Locator;
  readonly usersLink: Locator;
  readonly sampleQuestionsLink: Locator;
  readonly settingsLink: Locator;
  readonly collapseSidebarButton: Locator;
  readonly toggleSidebarButton: Locator;
  readonly searchInput: Locator;
  readonly searchShortcut: Locator;
  readonly backToChatButton: Locator;
  readonly githubLink: Locator;
  readonly userMenuButton: Locator;
  readonly breadcrumbs: Locator;
  readonly passwordDialogTitle: Locator;
  readonly currentPasswordInput: Locator;
  readonly newPasswordInput: Locator;
  readonly confirmPasswordInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.brand = page.getByRole("heading", { name: "Ragent AI 管理后台" });
    this.subtitle = page.getByText("Knowledge Console");
    this.dashboardLink = page.getByRole("link", { name: "Dashboard" });
    this.agentsLink = page.getByRole("link", { name: "智能体管理" });
    this.skillsLink = page.getByRole("link", { name: "技能管理" });
    this.knowledgeLink = page.getByRole("link", { name: "知识库管理" });
    this.knowledgeGraphLink = page.getByRole("link", { name: "知识图谱" });
    this.intentGroupButton = page.getByRole("button", { name: "意图管理" });
    this.intentTreeLink = page.getByRole("link", { name: "意图树配置" });
    this.intentListLink = page.getByRole("link", { name: "意图列表" });
    this.ingestionGroupButton = page.getByRole("button", { name: "数据通道" });
    this.pipelineLink = page.getByRole("link", { name: "流水线管理" });
    this.pipelineTaskLink = page.getByRole("link", { name: "流水线任务" });
    this.mappingsLink = page.getByRole("link", { name: "关键词映射" });
    this.tracesLink = page.getByRole("link", { name: "链路追踪" });
    this.changeLogsLink = page.getByRole("link", { name: "审计日志" });
    this.usersLink = page.getByRole("link", { name: "用户管理" });
    this.sampleQuestionsLink = page.getByRole("link", { name: "示例问题" });
    this.settingsLink = page.getByRole("link", { name: "系统设置" });
    this.collapseSidebarButton = page.getByRole("button", { name: "收起侧边栏" });
    this.toggleSidebarButton = page.getByRole("button", { name: "切换侧边栏" });
    this.searchInput = page.getByPlaceholder("筛选知识库...");
    this.searchShortcut = page.getByText("Ctrl K");
    this.backToChatButton = page.getByRole("button", { name: "返回聊天" });
    this.githubLink = page.getByRole("link", { name: "打开 GitHub 仓库" });
    this.userMenuButton = page.getByRole("button", { name: "用户菜单" });
    this.breadcrumbs = page.getByRole("navigation", { name: "面包屑" });
    this.passwordDialogTitle = page.getByRole("heading", { name: "修改密码" });
    this.currentPasswordInput = page.getByPlaceholder("请输入当前密码");
    this.newPasswordInput = page.getByPlaceholder("请输入新密码");
    this.confirmPasswordInput = page.getByPlaceholder("再次输入新密码");
  }

  async goto(path = "/admin/users") {
    await this.page.goto(path);
  }

  async waitUntilReady() {
    await this.brand.waitFor({ state: "visible" });
  }

  async openUsers() {
    await this.usersLink.click();
  }

  async openKnowledge() {
    await this.knowledgeLink.click();
  }

  async backToChat() {
    await this.backToChatButton.click();
  }
}
