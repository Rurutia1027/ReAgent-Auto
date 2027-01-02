import { expect, request, test, type APIRequestContext } from "@playwright/test";

import {
  createUserByApi,
  deleteUserByApi,
  getCurrentUser,
  loginByApi,
  updateUserByApi
} from "../../../src/helpers/api";
import { userById, userByUsername } from "../../../src/helpers/db";
import { apiBaseURL, e2eCredentials } from "../../../src/helpers/env";
import { saSessionExists, saTokenExists, saTokenLoginId } from "../../../src/helpers/redis";
import { readAuthStorage, writeAuthStorage } from "../../../src/helpers/storage";
import { AdminLayoutPage } from "../../../src/pages/admin/admin-layout.page";
import { ChatPage } from "../../../src/pages/chat.page";
import { ChangeLogsPage } from "../../../src/pages/change-logs.page";
import { LoginPage } from "../../../src/pages/login.page";
import { NotFoundPage } from "../../../src/pages/not-found.page";

const PROTECTED_PATHS = [
  "/",
  "/chat",
  "/chat/missing-session",
  "/change-logs",
  "/preview/doc/missing-doc-id",
  "/admin",
  "/admin/dashboard",
  "/admin/users",
  "/admin/knowledge",
  "/admin/settings"
];

function uniqueUsername(prefix: string) {
  return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
}

async function withApi<T>(fn: (api: APIRequestContext) => Promise<T>) {
  const api = await request.newContext({ baseURL: apiBaseURL() });
  try {
    return await fn(api);
  } finally {
    await api.dispose();
  }
}

async function adminToken() {
  return withApi(async (api) => {
    const { username, password } = e2eCredentials();
    const login = await loginByApi(api, username, password);
    expect(login.success).toBe(true);
    return login.data.token;
  });
}

async function loginAs(pageLogin: LoginPage, username: string, password: string) {
  await pageLogin.goto();
  await pageLogin.clearCredentials();
  await pageLogin.login(username, password);
}

test.describe("valid credentials", () => {
  test("signs in with valid credentials and lands on chat", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const chatPage = new ChatPage(page);
    const { username, password } = e2eCredentials();

    await loginAs(loginPage, username, password);

    await expect(page).toHaveURL(/\/chat\/?$/);
    await expect(chatPage.messageInput).toBeVisible();
    await expect(loginPage.heading).toHaveCount(0);
  });
});

test.describe("invalid credentials", () => {
  test("shows a frontend error when username and password are empty", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.clearCredentials();
    await loginPage.submit();

    await expect(page).toHaveURL(/\/login$/);
    await expect(loginPage.errorMessage).toHaveText("请输入用户名和密码。");
  });

  test("shows a frontend error when the password is wrong", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const { username } = e2eCredentials();

    await loginAs(loginPage, username, "wrong-password");

    await expect(page).toHaveURL(/\/login$/);
    await expect(loginPage.errorMessage).toHaveText("用户名或密码错误");
  });

  test("shows a frontend error when the username does not exist", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginAs(loginPage, "missing-e2e-user", "missing-e2e-user");

    await expect(page).toHaveURL(/\/login$/);
    await expect(loginPage.errorMessage).toHaveText("用户名或密码错误");
  });
});

test.describe("unauthenticated route guard", () => {
  for (const path of PROTECTED_PATHS) {
    test(`redirects unauthenticated visit of ${path} to login`, async ({ page }) => {
      const loginPage = new LoginPage(page);

      await page.goto(path);

      await expect(page).toHaveURL(/\/login$/);
      await expect(loginPage.heading).toBeVisible();
      await expect(loginPage.submitButton).toBeVisible();
    });
  }

  test("does not treat an unknown path as a login redirect", async ({ page }) => {
    const notFoundPage = new NotFoundPage(page);

    await notFoundPage.goto();

    await expect(page).not.toHaveURL(/\/login$/);
    await expect(notFoundPage.heading).toBeVisible();
  });
});

test.describe("login localStorage", () => {
  test("stores token and user metadata after a successful login", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const { username, password } = e2eCredentials();

    await loginAs(loginPage, username, password);
    await expect(page).toHaveURL(/\/chat\/?$/);

    const stored = await readAuthStorage(page);
    expect(stored.token).toBeTruthy();
    expect(stored.user).toBeTruthy();
    expect(stored.user?.username).toBe(username);
    expect(stored.user?.role).toBe("admin");
    expect(stored.user?.userId).toBeTruthy();
    expect(stored.user?.token).toBe(stored.token);
  });

  test("keeps github stars cache as optional local metadata", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const { username, password } = e2eCredentials();

    await loginAs(loginPage, username, password);
    await expect(page).toHaveURL(/\/chat\/?$/);
    await page.waitForTimeout(1500);

    const stored = await readAuthStorage(page);
    if (stored.githubStars) {
      expect(stored.githubStars.count).toBeGreaterThanOrEqual(0);
      expect(stored.githubStars.at).toBeGreaterThan(0);
    }
  });
});

test.describe("login API and DB consistency", () => {
  test("matches localStorage userId with /user/me and t_user", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const { username, password } = e2eCredentials();

    await loginAs(loginPage, username, password);
    await expect(page).toHaveURL(/\/chat\/?$/);

    const stored = await readAuthStorage(page);
    expect(stored.token).toBeTruthy();
    expect(stored.user?.userId).toBeTruthy();

    const currentUser = await withApi((api) => getCurrentUser(api, stored.token!));
    const dbUser = await userByUsername(username);

    expect(currentUser.success).toBe(true);
    expect(currentUser.data.userId).toBe(stored.user?.userId);
    expect(currentUser.data.username).toBe(username);
    expect(currentUser.data.role).toBe(stored.user?.role);

    expect(dbUser).toBeTruthy();
    expect(dbUser?.id).toBe(stored.user?.userId);
    expect(dbUser?.username).toBe(username);
    expect(dbUser?.role).toBe(stored.user?.role);
    expect(dbUser?.deleted).toBe(0);
  });
});

test.describe("login Sa-Token redis", () => {
  test("maps localStorage token to the same userId in Redis", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const { username, password } = e2eCredentials();

    await loginAs(loginPage, username, password);
    await expect(page).toHaveURL(/\/chat\/?$/);

    const stored = await readAuthStorage(page);
    expect(stored.token).toBeTruthy();
    expect(stored.user?.userId).toBeTruthy();

    const redisUserId = await saTokenLoginId(stored.token!);
    expect(redisUserId).toBe(stored.user?.userId);
    expect(await saSessionExists(stored.user!.userId)).toBe(true);
  });
});

test.describe("member user authorization", () => {
  test("lets a member open chat and blocks admin pages", async ({ page }) => {
    const username = uniqueUsername("e2e_member");
    const password = "e2e_member";
    const token = await adminToken();
    const created = await withApi((api) =>
      createUserByApi(api, token, { username, password, role: "user" })
    );
    expect(created.success).toBe(true);

    const loginPage = new LoginPage(page);
    const chatPage = new ChatPage(page);
    const changeLogsPage = new ChangeLogsPage(page);
    const adminLayout = new AdminLayoutPage(page);

    try {
      await loginAs(loginPage, username, password);
      await expect(page).toHaveURL(/\/chat\/?$/);
      await expect(chatPage.messageInput).toBeVisible();

      await changeLogsPage.goto();
      await changeLogsPage.waitUntilReady();
      await expect(page).toHaveURL(/\/change-logs\/?$/);

      await page.goto("/admin/users");
      await expect(page).toHaveURL(/\/chat\/?$/);
      await expect(adminLayout.brand).toHaveCount(0);
      await expect(chatPage.messageInput).toBeVisible();
    } finally {
      await withApi((api) => deleteUserByApi(api, token, created.data));
    }
  });
});

test.describe("deleted user session", () => {
  test("rejects password login after the user is deleted", async ({ page }) => {
    const username = uniqueUsername("e2e_deleted");
    const password = "e2e_deleted";
    const token = await adminToken();
    const created = await withApi((api) =>
      createUserByApi(api, token, { username, password, role: "user" })
    );

    const loginPage = new LoginPage(page);

    try {
      await withApi((api) => deleteUserByApi(api, token, created.data));

      await loginAs(loginPage, username, password);
      await expect(page).toHaveURL(/\/login$/);
      await expect(loginPage.errorMessage).toHaveText("用户名或密码错误");

      const dbUser = await userById(created.data);
      expect(dbUser?.deleted).toBe(1);
    } finally {
      const dbUser = await userById(created.data);
      if (dbUser && dbUser.deleted === 0) {
        await withApi((api) => deleteUserByApi(api, token, created.data));
      }
    }
  });

  test("keeps the previous Redis token after user deletion and fails current-user lookup", async ({ page }) => {
    const username = uniqueUsername("e2e_deleted_token");
    const password = "e2e_deleted_token";
    const admin = await adminToken();
    const created = await withApi((api) =>
      createUserByApi(api, admin, { username, password, role: "user" })
    );

    const loginPage = new LoginPage(page);

    try {
      await loginAs(loginPage, username, password);
      await expect(page).toHaveURL(/\/chat\/?$/);

      const stored = await readAuthStorage(page);
      expect(stored.token).toBeTruthy();
      expect(await saTokenLoginId(stored.token!)).toBe(created.data);

      await withApi((api) => deleteUserByApi(api, admin, created.data));

      expect(await saTokenExists(stored.token!)).toBe(true);
      expect(await saTokenLoginId(stored.token!)).toBe(created.data);

      const currentUser = await withApi((api) => getCurrentUser(api, stored.token!));
      expect(currentUser.success).toBe(false);
      expect(currentUser.message).toBe("系统执行出错");

      const dbUser = await userById(created.data);
      expect(dbUser?.deleted).toBe(1);
    } finally {
      const dbUser = await userById(created.data);
      if (dbUser && dbUser.deleted === 0) {
        await withApi((api) => deleteUserByApi(api, admin, created.data));
      }
    }
  });

  test("does not restore a deleted user session from leftover localStorage token", async ({ page }) => {
    const username = uniqueUsername("e2e_deleted_ui");
    const password = "e2e_deleted_ui";
    const admin = await adminToken();
    const created = await withApi((api) =>
      createUserByApi(api, admin, { username, password, role: "user" })
    );

    const loginPage = new LoginPage(page);
    const chatPage = new ChatPage(page);

    try {
      await loginAs(loginPage, username, password);
      await expect(page).toHaveURL(/\/chat\/?$/);
      const stored = await readAuthStorage(page);

      await withApi((api) => deleteUserByApi(api, admin, created.data));

      await writeAuthStorage(page, stored.token!, {
        userId: created.data,
        username,
        role: "user",
        avatar: stored.user?.avatar ?? null,
        token: stored.token!
      });
      await page.goto("/chat");

      const after = await readAuthStorage(page);
      const currentUser = await withApi((api) => getCurrentUser(api, stored.token!));
      expect(currentUser.success).toBe(false);

      if (page.url().includes("/login")) {
        await expect(loginPage.heading).toBeVisible();
      } else {
        await expect(page).toHaveURL(/\/chat\/?$/);
        await expect(chatPage.messageInput).toBeVisible();
        expect(after.token).toBe(stored.token);
      }
    } finally {
      const dbUser = await userById(created.data);
      if (dbUser && dbUser.deleted === 0) {
        await withApi((api) => deleteUserByApi(api, admin, created.data));
      }
    }
  });
});

test.describe("admin role revoked", () => {
  test("blocks admin pages after a fixture admin is demoted and logs in again", async ({ page }) => {
    const username = uniqueUsername("e2e_admin");
    const password = "e2e_admin";
    const admin = await adminToken();
    const created = await withApi((api) =>
      createUserByApi(api, admin, { username, password, role: "admin" })
    );

    const loginPage = new LoginPage(page);
    const chatPage = new ChatPage(page);
    const adminLayout = new AdminLayoutPage(page);

    try {
      await loginAs(loginPage, username, password);
      await expect(page).toHaveURL(/\/chat\/?$/);

      await page.goto("/admin/users");
      await adminLayout.waitUntilReady();
      await expect(page).toHaveURL(/\/admin\/users\/?$/);

      await withApi((api) => updateUserByApi(api, admin, created.data, { role: "user" }));

      await page.evaluate(() => {
        window.localStorage.removeItem("ragent_token");
        window.localStorage.removeItem("ragent_user");
      });

      await loginAs(loginPage, username, password);
      await expect(page).toHaveURL(/\/chat\/?$/);

      const stored = await readAuthStorage(page);
      expect(stored.user?.role).toBe("user");

      const dbUser = await userById(created.data);
      expect(dbUser?.role).toBe("user");
      expect(dbUser?.deleted).toBe(0);

      await page.goto("/admin/dashboard");
      await expect(page).toHaveURL(/\/chat\/?$/);
      await expect(adminLayout.brand).toHaveCount(0);
      await expect(chatPage.messageInput).toBeVisible();
    } finally {
      const dbUser = await userById(created.data);
      if (dbUser && dbUser.deleted === 0) {
        await withApi((api) => deleteUserByApi(api, admin, created.data));
      }
    }
  });
});
