import { type Locator, type Page } from "@playwright/test";

export class DocPreviewPage {
  readonly page: Page;
  readonly title: Locator;
  readonly loadingText: Locator;
  readonly errorText: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.getByRole("heading", { name: "文档预览" });
    this.loadingText = page.getByText("正在加载…");
    this.errorText = page.getByText("无法加载该文档，可能已被删除。");
  }

  async goto(docId: string) {
    await this.page.goto(`/preview/doc/${docId}`);
  }

  async waitUntilSettled() {
    await this.page.getByRole("heading").first().waitFor({ state: "visible" });
    await this.loadingText.waitFor({ state: "hidden" }).catch(() => undefined);
  }
}
