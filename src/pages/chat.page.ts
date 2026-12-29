import { type Locator, type Page } from '@playwright/test'; 

export class ChatPage {
  readonly page: Page;
  readonly wordmark: Locator;
  readonly brand: Locator;
  readonly githubLink: Locator;
  readonly rawLogButton: Locator;
  readonly rawLogTitle: Locator;
  readonly rawLogCloseButton: Locator;
  readonly welcomeHint: Locator;
  readonly sampleQuestionButtons: Locator;
  readonly messageInput: Locator;
  readonly messagePlaceholder: Locator;
  readonly sendButton: Locator;
  readonly stopButton: Locator;
  readonly newChatButton: Locator;
  readonly adminButton: Locator;
  readonly searchLabel: Locator;
  readonly searchInput: Locator;
  readonly emptySearch: Locator;
  readonly selectSessionsButton: Locator;
  readonly cancelSelectButton: Locator;
  readonly deleteSelectedButton: Locator;
  readonly userRows: Locator;
  readonly answerRows: Locator;
  readonly reasoningToggles: Locator;
  readonly toolSummaries: Locator;
  readonly confirmExecuteButton: Locator;
  readonly confirmCancelButton: Locator;
  readonly sessionButtons: Locator;
  readonly sessionActionButtons: Locator;
  readonly renameMenuItem: Locator;
  readonly deleteMenuItem: Locator;
  readonly renameInput: Locator;
  readonly deleteDialogConfirm: Locator;
  readonly deleteDialogCancel: Locator;
  readonly userMenuButton: Locator;
  readonly logoutMenuItem: Locator;



    constructor(page: Page) {
        this.page = page;
        this.wordmark = page.getByText("RAGENT");
        this.brand = page.getByText("智能体");
        this.githubLink = page.getByRole("link", { name: "打开 GitHub 仓库" });
        this.rawLogButton = page.getByRole("button", { name: "{ } 原始帧" });
        this.rawLogTitle = page.getByText(/原始帧/);
        this.rawLogCloseButton = page.getByRole("button", { name: "关闭" });
        this.welcomeHint = page.getByText("试试这些");
        this.sampleQuestionButtons = page.locator(".agent-empty-chip");
        this.messageInput = page.getByRole("textbox", { name: "消息" });
        this.messagePlaceholder = page.getByPlaceholder("给 RagentAI 发送消息");
        this.sendButton = page.getByRole("button", { name: "发送" });
        this.stopButton = page.getByRole("button", { name: "停止生成" });
        this.newChatButton = page.getByRole("button", { name: "新建会话 从空白开始" });
        this.adminButton = page.getByRole("button", { name: "管理后台" });
        this.searchLabel = page.getByText("搜索会话", { exact: true });
        this.searchInput = page.getByRole("textbox", { name: "搜索会话" });
        this.emptySearch = page.getByText("无匹配会话");
        this.selectSessionsButton = page.getByRole("button", { name: "选择" });
        this.cancelSelectButton = page.getByRole("button", { name: "取消" });
        this.deleteSelectedButton = page.getByRole("button", { name: "删除选中" });
        this.userRows = page.locator('.agent-stream .agent-row[data-channel="user"]');
        this.answerRows = page.locator('.agent-stream .agent-row[data-channel="answer"]');
        this.reasoningToggles = page.locator(".agent-reasoning-toggle");
        this.toolSummaries = page.locator(".agent-tool-summary");
        this.confirmExecuteButton = page.getByRole("button", { name: "确认执行" });
        this.confirmCancelButton = page.getByRole("button", { name: "取消" });
        this.sessionButtons = page.locator(".agent-session-btn");
        this.sessionActionButtons = page.getByRole("button", { name: "会话操作" });
        this.renameMenuItem = page.getByRole("menuitem", { name: "重命名" });
        this.deleteMenuItem = page.getByRole("menuitem", { name: "删除" });
        this.renameInput = page.getByRole("textbox", { name: "会话标题" });
        this.deleteDialogConfirm = page.getByRole("button", { name: "删除" });
        this.deleteDialogCancel = page.getByRole("button", { name: "取消" });
        this.userMenuButton = page.getByRole("button", { name: "用户菜单" });
        this.logoutMenuItem = page.getByRole("menuitem", { name: "退出登录" });
    }

    async goto () {
        await this.page.goto("/chat"); 
    }

    async gotoSession(sessionId: string) {
        await this.page.goto(`/chat/${sessionId}`); 
    }

    async waitUntilReady() {
        await this.messageInput.waitFor({state: "visible"}); 
        await this.sendButton.waitFor({state: "visible"}); 
    }

    async fillMessage(text: string) {
        await this.messageInput.fill(text); 
    }

    async send(text: string) {
        await this.fillMessage(text); 
        await this.sendButton.click();  
    }

    async sendWithEnter(text: string) {
        await this.fillMessage(text); 
        await this.messageInput.press("Enter");  
    }

    async stopGeneration() {
        await this.stopButton.click();
      }
    
      async startNewChat() {
        await this.newChatButton.click();
        await this.waitUntilReady();
      }
    
      async searchSessions(keyword: string) {
        await this.searchInput.fill(keyword);
      }
    
      async openSession(title: string) {
        await this.sessionButtons.filter({ hasText: title }).first().click();
      }
    
      async openSessionMenu(title: string) {
        const item = this.page.locator(".agent-session-item").filter({ hasText: title }).first();
        await item.hover();
        await item.getByRole("button", { name: "会话操作" }).click();
      }
    
      async renameSession(title: string, nextTitle: string) {
        await this.openSessionMenu(title);
        await this.renameMenuItem.click();
        await this.renameInput.fill(nextTitle);
        await this.renameInput.press("Enter");
      }
    
      async deleteSession(title: string) {
        await this.openSessionMenu(title);
        await this.deleteMenuItem.click();
        await this.deleteDialogConfirm.click();
      }
    
      async enterSelectMode() {
        await this.selectSessionsButton.click();
      }
    
      async pickSession(title: string) {
        await this.sessionButtons.filter({ hasText: title }).first().click();
      }
    
      async deleteSelectedSessions() {
        await this.deleteSelectedButton.click();
        await this.deleteDialogConfirm.click();
      }
    
      async clickSampleQuestion(question: string) {
        await this.sampleQuestionButtons.filter({ hasText: question }).click();
      }
    
      async toggleRawLog() {
        await this.rawLogButton.click();
      }
    
      async closeRawLog() {
        await this.rawLogCloseButton.click();
      }
    
      async confirmPendingTool() {
        await this.confirmExecuteButton.click();
      }
    
      async cancelPendingTool() {
        await this.confirmCancelButton.click();
      }
    
      async openAdmin() {
        await this.adminButton.click();
      }

      async logout() {
        await this.userMenuButton.click();
        await this.logoutMenuItem.click();
      }
    
      userMessage(text: string) {
        return this.userRows.filter({ hasText: text });
      }
    
      async waitForUserMessage(text: string) {
        await this.userMessage(text).waitFor({ state: "visible" });
      }
    
      async waitForReply(timeout = 120_000) {
        await this.stopButton.waitFor({ state: "visible", timeout: 15_000 }).catch(() => undefined);
        await this.sendButton.waitFor({ state: "visible", timeout });
        await this.answerRows.last().waitFor({ state: "visible", timeout });
      }
    
      async waitForSessionUrl(timeout = 30_000) {
        await this.page.waitForURL(/\/chat\/[^/]+$/, { timeout });
      }
}