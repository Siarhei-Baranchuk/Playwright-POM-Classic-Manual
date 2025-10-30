import { Locator, Page } from "@playwright/test";
import { URLS } from "../helpers/ui/urls";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage {
  readonly onlineBankingLink: Locator;
  readonly feedbackLink: Locator;

  constructor(page: Page) {
    super(page);
    this.onlineBankingLink = page.locator("#onlineBankingMenu");
    this.feedbackLink = page.locator("#feedback");
  }

  async openHP() {
    await this.openPage(URLS.HOME_PAGE);
  }
}