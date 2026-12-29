import { test, type Page } from "@playwright/test";

import { e2eCredentials } from "../../../../src/helpers/env";

async function login(page: Page) {
  const { username, password } = e2eCredentials();

  await page.goto("/login");
  await page.getByRole("textbox", { name: "请输入用户名" }).fill(username);
  await page.getByRole("textbox", { name: "请输入密码" }).fill(password);
  await page.getByRole("button", { name: "登录" }).click();
  await page.waitForURL(/\/chat\/?$/);
}

test.describe("login page: all locators", () => {
  test("drive login locators", async ({ page }) => {
    await page.goto("/login");

    const usernameInput = page.getByRole("textbox", { name: "请输入用户名" });
    const passwordInput = page.getByRole("textbox", { name: "请输入密码" });
    const togglePassword = page.getByRole("button", { name: "显示或隐藏密码" });
    const rememberMe = page.getByRole("checkbox", { name: "记住我" });
    const submitButton = page.getByRole("button", { name: "登录" });

    await usernameInput.fill("demo-user");
    await passwordInput.fill("demo-pass");
    await togglePassword.click();
    await rememberMe.click();
    await usernameInput.fill("admin");
    await passwordInput.fill("admin");
    await submitButton.click();
  });
});

test.describe("not found page: all locators", () => {
  test("drive not found locators", async ({ page }) => {
    await page.goto("/this-path-go-to-not-found");

    const heading = page.getByText("页面不存在", { exact: true });
    const description = page.getByText("你访问的页面不存在。");
    const backToChat = page.getByRole("link", { name: "返回聊天" });

    await heading.hover();
    await description.hover();
    await backToChat.click();
  });
});

test.describe("agent chat page: all locators", () => {
  test("drive chat welcome locators", async ({ page }) => {
    await login(page);

    const messageInput = page.getByRole("textbox", { name: "消息" });
    const newChatButton = page.getByRole("button", { name: "新建会话 从空白开始" });
    const searchInput = page.getByRole("textbox", { name: "搜索会话" });

    await messageInput.fill("这是一条调试消息");
    await searchInput.fill("missing-session");
    await searchInput.fill("");
    await messageInput.fill("");
    await newChatButton.click();
  });
});

test.describe("change logs page: all locators", () => {
  test("drive change log locators", async ({ page }) => {
    await login(page);
    await page.goto("/change-logs");

    const bizTypeFilter = page.getByRole("combobox", { name: "业务类型筛选" });
    const bizIdInput = page.getByPlaceholder("业务 ID");
    const operatorInput = page.getByPlaceholder("操作人");
    const searchButton = page.getByRole("button", { name: "查询" });
    const resetButton = page.getByRole("button", { name: "重置" });
    const detailButton = page.getByRole("button", { name: "详情" }).first();

    await bizIdInput.fill("debug-biz-id");
    await operatorInput.fill("admin");
    await searchButton.click();
    await resetButton.click();
    await bizTypeFilter.click();
    await page.keyboard.press("Escape");
    await detailButton.click();
  });
});

test.describe("workflow chat page: all locators", () => {
  test("drive workflow chat locators", async ({ page }) => {
    await login(page);
    await page.goto("/test-chat-page");

    const messageInput = page.getByRole("textbox", { name: "发送消息" });
    const sendButton = page.getByRole("button", { name: "发送消息" });
    const deepThinking = page.getByRole("button", { name: "深度思考" });

    await messageInput.fill("你好");
    await deepThinking.click();
    await messageInput.fill("");
    await sendButton.focus();
  });
});

test.describe("doc preview page: all locators", () => {
  test("drive missing document locators", async ({ page }) => {
    await login(page);
    await page.goto("/preview/doc/missing-doc-id");

    const title = page.locator("header h1");
    const errorText = page.getByText("无法加载该文档，可能已被删除。");

    await title.hover();
    await errorText.hover();
  });
});
