import { test } from "@playwright/test";

import { listLocators, loginAsAdmin } from "./helpers";

test.describe("ChangeLogsPage", () => {
  test("list locators", async ({ page }) => {
    await loginAsAdmin(page);
    await page.goto("/change-logs");
    await page.getByRole("heading", { name: "变更审计" }).waitFor();

    await listLocators({
      backToChat: page.getByRole("button", { name: "返回聊天" }),
      chatLink: page.getByRole("button", { name: "对话" }),
      brand: page.getByText("Ragent AI"),
      shellSubtitle: page.getByText("业务变更审计"),
      heading: page.getByRole("heading", { name: "变更审计" }),
      subtitle: page.getByText("查看业务数据的新增、修改、删除、启用与禁用记录"),
      bizTypeFilter: page.getByRole("combobox", { name: "业务类型筛选" }),
      operationFilter: page.getByRole("combobox", { name: "操作类型筛选" }),
      resultFilter: page.getByRole("combobox", { name: "结果筛选" }),
      bizIdInput: page.getByPlaceholder("业务 ID"),
      operatorInput: page.getByPlaceholder("操作人"),
      beginDate: page.locator('input[type="date"]').nth(0),
      endDate: page.locator('input[type="date"]').nth(1),
      searchButton: page.getByRole("button", { name: "查询" }),
      resetButton: page.getByRole("button", { name: "重置" }),
      detailButtons: page.getByRole("button", { name: "详情" }),
      contextButtons: page.getByRole("button", { name: "上下文" }),
      firstPage: page.getByRole("button", { name: "首页" }),
      prevPage: page.getByRole("button", { name: "上一页" }),
      nextPage: page.getByRole("button", { name: "下一页" }),
      lastPage: page.getByRole("button", { name: "末页" }),
      pageSize: page.getByRole("combobox").filter({ hasText: "条" }),
      emptyState: page.getByText("暂无变更审计日志")
    });
  });
});
