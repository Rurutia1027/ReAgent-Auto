import { type Locator, type Page } from "@playwright/test";

import { apiBaseURL, e2eCredentials } from "../../../../src/helpers/env";

export async function loginAsAdmin(page: Page) {
  const { username, password } = e2eCredentials();
  await page.goto("/login");
  await page.getByRole("textbox", { name: "请输入用户名" }).fill(username);
  await page.getByRole("textbox", { name: "请输入密码" }).fill(password);
  await page.getByRole("button", { name: "登录" }).click();
  await page.waitForURL(/\/chat\/?$/);
}

export async function listLocators(locators: Record<string, Locator>) {
  const entries = Object.entries(locators);
  if (entries.length === 0) {
    return locators;
  }

  const page = entries[0][1].page();
  const inspecting = Boolean(process.env.PWDEBUG);

  for (const [name, locator] of entries) {
    await page.hideHighlight();

    const count = await locator.count();
    const visible = count > 0 ? await locator.first().isVisible().catch(() => false) : false;

    if (count > 0) {
      if (visible) {
        await locator.first().scrollIntoViewIfNeeded().catch(() => undefined);
      }
      await locator.highlight({
        style: "outline: 3px solid #ff3b30; background: rgba(255, 59, 48, 0.18)"
      });
    }

    console.log(`[locator] ${name} count=${count} visible=${visible} ${locator.toString()}`);

    if (inspecting) {
      await page.pause();
    } else {
      await page.waitForTimeout(500);
    }
  }

  await page.hideHighlight();
  return locators;
}

export async function adminToken() {
  const { username, password } = e2eCredentials();
  const response = await fetch(`${apiBaseURL()}auth/login`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ username, password })
  });
  const body = await response.json();
  return body.data.token as string;
}

export async function firstRecordId(path: string) {
  const token = await adminToken();
  const response = await fetch(`${apiBaseURL()}${path}`, {
    headers: { Authorization: token }
  });
  const body = await response.json();
  const data = body.data;
  if (Array.isArray(data)) {
    return data[0]?.id ? String(data[0].id) : "";
  }
  if (data?.records?.[0]?.id) {
    return String(data.records[0].id);
  }
  if (data?.agents?.[0]?.id) {
    return String(data.agents[0].id);
  }
  return "";
}
