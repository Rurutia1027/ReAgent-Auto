import { expect, test } from "@playwright/test";

import { e2eCredentials } from "../../../src/helpers/env";
import { LoginPage } from "../../../src/pages/login.page";

test.describe("Login critical flow", () => {
  test("redirects unauthenticated users from chat to login", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await page.goto("/chat");

    await expect(page).toHaveURL(/\/login$/);
    await expect(loginPage.heading).toBeVisible();
    await expect(loginPage.submitButton).toBeVisible();
  });

  test("shows an error when username and password are empty", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.clearCredentials();
    await loginPage.submit();

    await expect(page).toHaveURL(/\/login$/);
    await expect(loginPage.errorMessage).toHaveText("请输入用户名和密码。");
  });

  test("stays on login when the password is wrong", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const { username } = e2eCredentials();

    await loginPage.goto();
    await loginPage.login(username, "wrong-password");

    await expect(page).toHaveURL(/\/login$/);
    await expect(loginPage.errorMessage).toHaveText("用户名或密码错误");
  });

  test("signs in with valid credentials and lands on chat", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const { username, password } = e2eCredentials();

    await loginPage.goto();
    await loginPage.login(username, password);

    await expect(page).toHaveURL(/\/chat\/?$/);
    await expect(loginPage.heading).toHaveCount(0);
  });

  test("redirects authenticated users from login to chat", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const { username, password } = e2eCredentials();

    await loginPage.goto();
    await loginPage.login(username, password);
    await expect(page).toHaveURL(/\/chat\/?$/);

    await page.goto("/login");

    await expect(page).toHaveURL(/\/chat\/?$/);
    await expect(loginPage.heading).toHaveCount(0);
  });
});
