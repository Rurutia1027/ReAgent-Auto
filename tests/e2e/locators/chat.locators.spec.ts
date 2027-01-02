import { test } from "@playwright/test";

import { listLocators, loginAsAdmin } from "./helpers";

test.describe("AgentChatPage", () => {
  test("list locators", async ({ page }) => {
    await loginAsAdmin(page);
    await page.goto("/chat");
    await page.getByRole("textbox", { name: "消息" }).waitFor();

    await listLocators({
      wordmark: page.getByText("RAGENT"),
      brand: page.getByText("智能体"),
      githubLink: page.getByRole("link", { name: "打开 GitHub 仓库" }),
      rawLogButton: page.getByRole("button", { name: "{ } 原始帧" }),
      newChatButton: page.getByRole("button", { name: "新建会话 从空白开始" }),
      adminButton: page.getByRole("button", { name: "管理后台" }),
      searchLabel: page.getByText("搜索会话", { exact: true }),
      searchInput: page.getByRole("textbox", { name: "搜索会话" }),
      selectSessionsButton: page.getByRole("button", { name: "选择" }),
      messageInput: page.getByRole("textbox", { name: "消息" }),
      messagePlaceholder: page.getByPlaceholder("给 RagentAI 发送消息"),
      sendButton: page.getByRole("button", { name: "发送" }),
      welcomeHint: page.getByText("试试这些"),
      userMenuButton: page.getByRole("button", { name: "用户菜单" })
    });
  });
});
