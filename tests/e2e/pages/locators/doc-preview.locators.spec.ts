import { test } from "@playwright/test";

import { listLocators, loginAsAdmin } from "./helpers";

test.describe("DocPreviewPage", () => {
  test("list locators", async ({ page }) => {
    await loginAsAdmin(page);
    await page.goto("/preview/doc/missing-doc-id");
    await page.getByText("无法加载该文档，可能已被删除。").waitFor();

    await listLocators({
      title: page.getByRole("heading", { name: "文档预览" }),
      loadingText: page.getByText("正在加载…"),
      errorText: page.getByText("无法加载该文档，可能已被删除。")
    });
  });
});
