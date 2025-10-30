import { Locator, Page } from "@playwright/test";
import { URLS } from "../helpers/ui/urls";
import { BasePage } from "./BasePage";

export class AccountActivityPage extends BasePage {
  // Show Transactions Tab
  readonly accountActivityShowTransactionsTabHeading: Locator;
  readonly accountId: Locator;
  readonly accountTableContent: Locator;
  readonly accountTableContentNoResults: Locator;
  // Find Transactions Tab
  readonly findTransactionsTabLink: Locator;
  readonly accountActivityFindTransactionsTabHeading: Locator;
  readonly descriptionInput: Locator;
  readonly amountsFromInput: Locator;
  readonly amountsToInput: Locator;
  readonly typeSelectOption: Locator;
  readonly findButton: Locator;

  constructor(page: Page) {
    super(page);
    // Show Transactions Tab
    this.accountActivityShowTransactionsTabHeading = page.getByRole("heading", {
      name: "Show Transactions",
    });
    this.accountId = page.locator("#aa_accountId");
    this.accountTableContent = page.locator(
      "#all_transactions_for_account tbody tr",
    );
    this.accountTableContentNoResults = page.locator(".well");
    // Find Transactions Tab
    this.findTransactionsTabLink = page.locator("text=Find Transactions");
    this.accountActivityFindTransactionsTabHeading = page.getByRole("heading", {
      name: "Find Transactions",
    });
    this.descriptionInput = page.locator("#aa_description");
    this.amountsFromInput = page.locator("#aa_fromAmount");
    this.amountsToInput = page.locator("#aa_toAmount");
    this.typeSelectOption = page.locator("#aa_type");
    this.findButton = page.locator(".btn-primary");
  }

  async openAA() {
    await this.openPage(URLS.ACCOUNT_ACTIVITY_PAGE);
  }
}
