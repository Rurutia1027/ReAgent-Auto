import { expect, request, test } from "@playwright/test";

import { loginByApi, readResult, type CurrentUserData } from "../../src/helpers/api";
import { apiBaseURL, e2eCredentials } from "../../src/helpers/env";

test.describe("Auth API", () => {
  test("logs in with valid credentials and returns a token", async () => {
    const api = await request.newContext({ baseURL: apiBaseURL() });
    const { username, password } = e2eCredentials();

    try {
      const result = await loginByApi(api, username, password);

      expect(result.code).toBe("0");
      expect(result.success).toBe(true);
      expect(result.data.token).toBeTruthy();
      expect(result.data.userId).toBeTruthy();
      expect(result.data.role).toBeTruthy();
    } finally {
      await api.dispose();
    }
  });

  test("rejects a wrong password", async () => {
    const api = await request.newContext({ baseURL: apiBaseURL() });
    const { username } = e2eCredentials();

    try {
      const result = await loginByApi(api, username, "wrong-password");

      expect(result.code).not.toBe("0");
      expect(result.success).toBe(false);
      expect(result.data).toBeNull();
      expect(result.message).toBe("用户名或密码错误");
    } finally {
      await api.dispose();
    }
  });

  test("rejects an empty username and password", async () => {
    const api = await request.newContext({ baseURL: apiBaseURL() });

    try {
      const result = await loginByApi(api, "", "");

      expect(result.code).not.toBe("0");
      expect(result.success).toBe(false);
      expect(result.message).toBe("用户名或密码不能为空");
    } finally {
      await api.dispose();
    }
  });

  test("returns the current user when the token is valid", async () => {
    const api = await request.newContext({ baseURL: apiBaseURL() });
    const { username, password } = e2eCredentials();

    try {
      const login = await loginByApi(api, username, password);
      const response = await api.get("user/me", {
        headers: { Authorization: login.data.token }
      });
      const result = await readResult<CurrentUserData>(response);

      expect(result.code).toBe("0");
      expect(result.success).toBe(true);
      expect(result.data.username).toBe(username);
      expect(result.data.userId).toBe(login.data.userId);
      expect(result.data.role).toBe(login.data.role);
    } finally {
      await api.dispose();
    }
  });

  test("rejects current-user lookup without a token", async () => {
    const api = await request.newContext({ baseURL: apiBaseURL() });

    try {
      const response = await api.get("user/me");
      const result = await readResult<null>(response);

      expect(result.code).not.toBe("0");
      expect(result.success).toBe(false);
      expect(result.message).toBe("未登录或登录已过期");
    } finally {
      await api.dispose();
    }
  });

  test("invalidates the token after logout", async () => {
    const api = await request.newContext({ baseURL: apiBaseURL() });
    const { username, password } = e2eCredentials();

    try {
      const login = await loginByApi(api, username, password);
      const logoutResponse = await api.post("auth/logout", {
        headers: { Authorization: login.data.token }
      });
      const logoutResult = await readResult<null>(logoutResponse);

      expect(logoutResult.code).toBe("0");
      expect(logoutResult.success).toBe(true);

      const meResponse = await api.get("user/me", {
        headers: { Authorization: login.data.token }
      });
      const meResult = await readResult<null>(meResponse);

      expect(meResult.success).toBe(false);
      expect(meResult.message).toBe("未登录或登录已过期");
    } finally {
      await api.dispose();
    }
  });
});
