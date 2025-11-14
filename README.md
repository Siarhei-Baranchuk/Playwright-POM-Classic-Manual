# Playwright Test Automation Framework

> Comprehensive framework for UI and API test automation using Playwright and TypeScript.

This framework is designed for test automation of Zero Bank web application and ReqRes REST API. 
Built on the Page Object Model pattern with clear separation of concerns between components.

### Key Principles:

✅ **Page Objects** - only locators and interaction methods
✅ **Helpers** - centralized storage of test data and constants
✅ **Tests** - business logic and assertions
✅ **TypeScript** - strict typing for error prevention
✅ **Multi-browser** - support for Chromium, Firefox, WebKit


## 🚀 Running Tests

### Basic Commands

```bash
# Run all tests (E2E + API)
npm run test-all

# Run E2E tests only
npm run test-e2e

# Run API tests only
npm run test-api
```

### Running in Headed Mode

```bash
# All tests with browser UI
npm run test-all-headed

# E2E tests in specific browser
npm run test-e2e-chrome    # Chromium
npm run test-e2e-firefox   # Firefox
npm run test-e2e-webkit    # WebKit

```

## 📁 Project Structure

```
Playwright-PO-1-main/
│
├── PageObjects/                    # Page Object classes
│   ├── Components/                 # Reusable components
│   │   └── NavBar.ts              # Navigation bar
│   ├── BasePage.ts                # Base class for all pages
│   ├── HomePage.ts                # Home page
│   ├── LoginPage.ts               # Login page
│   ├── AccountActivityPage.ts     # Account activity
│   ├── TransferFundsPage.ts       # Transfer funds
│   ├── PayBillsPage.ts            # Pay bills
│   └── ...                        # Other pages
│
├── tests/                         # Tests
│   ├── e2e-ui-tests/              # E2E UI tests
│   │   ├── e2e-login.spec.ts
│   │   ├── e2e-payment.spec.ts
│   │   ├── e2e-transfer-funds.spec.ts
│   │   ├── e2e-filter-transactions.spec.ts
│   │   └── ...
│   ├── e2e-ui-tests2/             # Additional E2E tests
│   │   └── ...
│   └── api-tests/                 # API tests
│       ├── create-user.spec.ts
│       ├── users-list.spec.ts
│       └── ...
│
├── helpers/                       # Helper modules
│   ├── ui/                        # UI test helpers
│   │   ├── user-data.ts          # User test data
│   │   ├── messages.ts           # Text constants
│   │   ├── urls.ts               # URL addresses
│   │   └── functions.ts          # Utilities
│   └── api/                       # API test helpers
│       ├── user-data.ts          # API test data
│       └── endpoints.ts          # API endpoints
│
├── playwright.config.ts           # Playwright configuration
├── package.json                   # Dependencies and scripts
├── tsconfig.json                  # TypeScript configuration
└── README.md                      # Project documentation
```

## 🎭 Page Object Model

### Structure

All Page Objects follow the same pattern:

```typescript
export class PageName extends BasePage {
  readonly element: Locator;        // 1. Declare locators

  constructor(page: Page) {         // 2. Initialize in constructor
    super(page);
    this.element = page.locator("#id");
  }

  async doSomething() {             // 3. Create action methods
    await this.element.click();
  }
}
```

### Examples from this project

**Page with actions (LoginPage):**

```typescript
export class LoginPage extends BasePage {
  readonly userNameInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page);
    this.userNameInput = page.locator("#user_login");
    this.passwordInput = page.locator("#user_password");
    this.submitButton = page.getByRole("button", { name: "Sign in" });
  }

  async login(username: string, password: string) {
    await this.userNameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }
}
```


### Common Features

| Feature | Implementation |
|---------|----------------|
| Locators | `readonly elementName: Locator` |
| Inheritance | `extends BasePage` |
| Initialization | All locators in `constructor()` |
| Type safety | TypeScript types for all parameters |
| Constants | URLs from `helpers/ui/urls.ts` |
| Selectors priority | `getByRole()` > `locator("#id")` > `locator(".class")` |

## ✍️ Writing Tests

### Test Structure

```typescript
import { test, expect } from "@playwright/test";
import { HomePage } from "../../PageObjects/HomePage";
import { LoginPage } from "../../PageObjects/LoginPage";
import { NavBar } from "../../PageObjects/Components/NavBar";
import { USER_DATA } from "../../helpers/ui/user-data";
import { MESSAGES } from "../../helpers/ui/messages";

test.describe("Feature Name", () => {
  let homePage: HomePage;
  let loginPage: LoginPage;
  let navBar: NavBar;

  test.beforeEach(async ({ page }) => {
    // Initialize Page Objects
    homePage = new HomePage(page);
    loginPage = new LoginPage(page);
    navBar = new NavBar(page);

    // Preconditions
    await homePage.openHP();
    await navBar.signInButton.click();
    await loginPage.login(USER_DATA.USER_NAME, USER_DATA.USER_PASSWORD);
    await page.waitForLoadState("networkidle");
  });

  test("Test Case Name", async ({ page }) => {
    // Arrange - setup
    await somePage.openPage();

    // Act - actions
    await somePage.performAction();

    // Assert - verifications
    await expect(somePage.result).toBeVisible();
    await expect(somePage.result).toHaveText(MESSAGES.EXPECTED_TEXT);
  });
});
```

## 📊 Reports

### HTML Report (Built-in)

```bash
# Run tests with HTML report generation
npm run test-all-report
```

### Allure Report

```bash
# Generate Allure report
npm run generate-allure-report

# Open Allure report
npm run open-allure-report
```

### Test Failure Artifacts

When tests fail, the following are automatically saved:

- **Videos** - full test recording (`test-results/`)
- **Screenshots** - moment of failure
- **Traces** - for detailed debugging

### Projects

The framework is configured with 4 projects:

1. **e2e-chromium** - E2E tests in Chromium (default)
2. **e2e-firefox** - E2E tests in Firefox
3. **e2e-webkit** - E2E tests in WebKit
4. **api-tests** - API tests

### Environment Variables

To use environment variables:

1. Create a `.env` file in the project root:

```env
BASE_URL=http://zero.webappsecurity.com
API_BASE_URL=https://reqres.in/api
USERNAME=your_username
PASSWORD=your_password
```

2. Uncomment dotenv in `helpers/ui/urls.ts` and `helpers/api/endpoints.ts`:

```typescript
import dotenv from "dotenv";
dotenv.config();

export const BASE_URL = process.env.BASE_URL || "http://zero.webappsecurity.com";
```


## 📞 Contact

Siarhei Baranchuk

---