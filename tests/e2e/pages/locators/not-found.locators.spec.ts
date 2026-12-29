import { test } from "@playwright/test";

import { listLocators } from "./helpers";

test.describe("NotFoundPage", () => {
  test("list locators", async ({ page }) => {
    await page.goto("/this-path-go-to-not-found");

    await listLocators({
      heading: page.getByText("页面不存在", { exact: true }),
      description: page.getByText("你访问的页面不存在。"),
      backToChat: page.getByRole("link", { name: "返回聊天" })
    });
  });
});
