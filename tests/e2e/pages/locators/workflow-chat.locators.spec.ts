import { test } from "@playwright/test";

import { listLocators, loginAsAdmin } from "./helpers";

test.describe("ChatPage", () => {
  test("list locators", async ({ page }) => {
    await loginAsAdmin(page);
    await page.goto("/test-chat-page");
    await page.getByRole("heading", { name: "把问题变成清晰答案" }).waitFor();

    await listLocators({
      toggleSidebar: page.getByRole("button", { name: "切换侧边栏" }),
      sessionTitle: page.getByText("新对话"),
      githubLink: page.getByRole("link", { name: "打开 GitHub 仓库" }),
      newChatButton: page.getByRole("button", { name: "新建对话 从空白开始" }),
      adminButton: page.getByRole("button", { name: "管理后台" }),
      searchInput: page.getByPlaceholder("搜索对话..."),
      userMenuButton: page.getByRole("button", { name: "用户菜单" }),
      welcomeBadge: page.getByText("RAG 智能问答"),
      welcomeHeading: page.getByRole("heading", { name: "把问题变成清晰答案" }),
      welcomeSubtitle: page.getByText("结构化提问、知识检索与深度思考，一次对话给出可执行方案"),
      messageInput: page.getByRole("textbox", { name: "发送消息" }),
      sendButton: page.getByRole("button", { name: "发送消息" }),
      deepThinking: page.getByRole("button", { name: "深度思考" }),
      starterHint: page.getByText("试试这些开场"),
      presetSummary: page.getByRole("button", { name: /内容总结/ }),
      presetBreakdown: page.getByRole("button", { name: /任务拆解/ }),
      presetExpand: page.getByRole("button", { name: /灵感扩展/ })
    });
  });
});
