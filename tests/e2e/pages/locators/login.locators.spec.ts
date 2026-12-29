import { test } from "@playwright/test";

import { listLocators } from "./helpers";

test.describe("LoginPage", () => {
  test("list locators", async ({ page }) => {
    await page.goto("/login");

    await listLocators({
      heading: page.getByText("欢迎回来"),
      subtitle: page.getByText("登录后继续你的检索增强对话。"),
      usernameLabel: page.getByText("用户名", { exact: true }),
      passwordLabel: page.getByText("密码", { exact: true }),
      usernameInput: page.getByRole("textbox", { name: "请输入用户名" }),
      passwordInput: page.getByRole("textbox", { name: "请输入密码" }),
      togglePassword: page.getByRole("button", { name: "显示或隐藏密码" }),
      rememberMe: page.getByRole("checkbox", { name: "记住我" }),
      adminHint: page.getByText("账号由管理员初始化"),
      submitButton: page.getByRole("button", { name: "登录" })
    });
  });
});
