import { type Locator, type Page } from "@playwright/test";

export class WorkflowChatPage {
  readonly page: Page;
  readonly toggleSidebarButton: Locator;
  readonly sessionTitle: Locator;
  readonly githubLink: Locator;
  readonly newChatButton: Locator;
  readonly adminButton: Locator;
  readonly searchInput: Locator;
  readonly userMenuButton: Locator;
  readonly welcomeBadge: Locator;
  readonly welcomeHeading: Locator;
  readonly welcomeSubtitle: Locator;
  readonly messageInput: Locator;
  readonly sendButton: Locator;
  readonly deepThinkingButton: Locator;
  readonly starterHint: Locator;
  readonly presetSummary: Locator;
  readonly presetBreakdown: Locator;
  readonly presetExpand: Locator;
  readonly chatInput: Locator;
  readonly stopButton: Locator;
  readonly logoutMenuItem: Locator;

  constructor(page: Page) {
    this.page = page;
    this.toggleSidebarButton = page.getByRole("button", { name: "切换侧边栏" });
    this.sessionTitle = page.getByText("新对话");
    this.githubLink = page.getByRole("link", { name: "打开 GitHub 仓库" });
    this.newChatButton = page.getByRole("button", { name: "新建对话 从空白开始" });
    this.adminButton = page.getByRole("button", { name: "管理后台" });
    this.searchInput = page.getByPlaceholder("搜索对话...");
    this.userMenuButton = page.getByRole("button", { name: "用户菜单" });
    this.welcomeBadge = page.getByText("RAG 智能问答");
    this.welcomeHeading = page.getByRole("heading", { name: "把问题变成清晰答案" });
    this.welcomeSubtitle = page.getByText("结构化提问、知识检索与深度思考，一次对话给出可执行方案");
    this.messageInput = page.getByRole("textbox", { name: "发送消息" });
    this.sendButton = page.getByRole("button", { name: "发送消息" });
    this.deepThinkingButton = page.getByRole("button", { name: "深度思考" });
    this.starterHint = page.getByText("试试这些开场");
    this.presetSummary = page.getByRole("button", { name: /内容总结/ });
    this.presetBreakdown = page.getByRole("button", { name: /任务拆解/ });
    this.presetExpand = page.getByRole("button", { name: /灵感扩展/ });
    this.chatInput = page.getByRole("textbox", { name: "聊天输入框" });
    this.stopButton = page.getByRole("button", { name: "停止生成" });
    this.logoutMenuItem = page.getByRole("menuitem", { name: "退出登录" });
  }

  async goto() {
    await this.page.goto("/test-chat-page");
  }

  async waitUntilReady() {
    await this.welcomeHeading.waitFor({ state: "visible" });
    await this.messageInput.waitFor({ state: "visible" });
  }

  currentInput() {
    return this.chatInput.or(this.messageInput);
  }

  async fillMessage(text: string) {
    await this.currentInput().fill(text);
  }

  async send(text: string) {
    await this.fillMessage(text);
    await this.sendButton.click();
  }

  async toggleDeepThinking() {
    await this.deepThinkingButton.click();
  }

  async startNewChat() {
    await this.newChatButton.click();
    await this.waitUntilReady();
  }

  async searchSessions(keyword: string) {
    await this.searchInput.fill(keyword);
  }

  async logout() {
    await this.userMenuButton.click();
    await this.logoutMenuItem.click();
  }
}
