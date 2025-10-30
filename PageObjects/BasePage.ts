import { expect, Page } from "@playwright/test";

export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async openPage(url: string) {
    await this.page.goto(url);
    await expect(this.page).toHaveURL(url);
  }

  async waitForLoad() {
    await this.page.waitForLoadState("networkidle");
  }

  async waitForDomContentLoaded() {
    await this.page.waitForLoadState("domcontentloaded");
  }

  async takeScreenshot(path: string, fullPage: boolean = false) {
    await this.page.screenshot({ path, fullPage });
  }

  async getTitle(): Promise<string> {
    return await this.page.title();
  }

  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }
}
