# Playwright Test Automation Framework

> Comprehensive framework for UI and API test automation using Playwright and TypeScript.

This framework is designed for test automation of Zero Bank web application and ReqRes REST API. Built on the Page Object Model pattern with clear separation of concerns between components.

## 📋 Table of Contents

- [Architecture](#architecture)
- [Installation](#installation)
- [Running Tests](#running-tests)
- [Project Structure](#project-structure)
- [Page Object Model](#page-object-model)
- [Writing Tests](#writing-tests)
- [Reports](#reports)
- [Configuration](#configuration)

## 🏗️ Architecture

The framework is built on the **Separation of Concerns** principle:

```
┌─────────────────────────────────────────────────────────┐
│                   Tests Layer                           │
│  • E2E UI Tests (login, payments, transfers, etc.)      │
│  • API Tests (users, resources, etc.)                   │
└─────────────────┬───────────────────────────────────────┘
                  │
        ┌─────────┴─────────┐
        ▼                   ▼
┌───────────────┐   ┌───────────────┐
│ Page Objects  │   │    Helpers    │
│               │   │               │
│ • Locators    │   │ • Test Data   │
│ • Actions     │   │ • Constants   │
│ • Components  │   │ • Utilities   │
└───────────────┘   └───────────────┘
```

### Key Principles:

✅ **Page Objects** - only locators and interaction methods
✅ **Helpers** - centralized storage of test data and constants
✅ **Tests** - business logic and assertions
✅ **TypeScript** - strict typing for error prevention
✅ **Multi-browser** - support for Chromium, Firefox, WebKit

## 📦 Installation

### Prerequisites

- Node.js >= 20.x
- npm >= 10.x

### Installing Dependencies

```bash
# Clone the repository
git clone <repository-url>
cd Playwright-PO-1-main

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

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

### Running Specific Tests

```bash
# Run a specific file
npx playwright test tests/e2e-ui-tests/e2e-login.spec.ts

# Run test by name
npx playwright test -g "Login / Logout Test"

# Run in specific project
npx playwright test --project=e2e-chromium
npx playwright test --project=api-tests
```

### Debugging Tests

```bash
# Run in debug mode
npx playwright test --debug

# Run specific test in debug mode
npx playwright test tests/e2e-ui-tests/e2e-login.spec.ts --debug

# Open UI Mode for interactive debugging
npx playwright test --ui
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

**Simple page (HomePage):**

```typescript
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
```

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

**Reusable component (NavBar):**

```typescript
export class NavBar {
  readonly page: Page;
  readonly signInButton: Locator;
  readonly searchInput: Locator;
  readonly logoutLink: Locator;
  readonly payBillsTab: Locator;

  constructor(page: Page) {
    this.page = page;
    this.signInButton = page.locator("#signin_button");
    this.searchInput = page.locator("#searchTerm");
    this.logoutLink = page.locator("#logout_link");
    this.payBillsTab = page.locator("#pay_bills_tab");
  }

  async searchFor(value: string) {
    await this.searchInput.fill(value);
    await this.page.keyboard.press("Enter");
  }

  async logout() {
    await this.userProfileDropdown.click();
    await this.logoutLink.click();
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

### Rules

✅ **DO:**
- Use `readonly` for locators
- Inherit from `BasePage`
- Create methods for user actions
- Use constants from helpers

❌ **DON'T:**
- Store test data in Page Objects
- Add assertions in Page Objects
- Use business logic in Page Objects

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

### Using Test Data

```typescript
// ❌ Incorrect - hardcoded values
await page.fill("#username", "john_doe");
await expect(message).toHaveText("Success!");

// ✅ Correct - using constants
import { USER_DATA } from "../../helpers/ui/user-data";
import { MESSAGES } from "../../helpers/ui/messages";

await page.fill("#username", USER_DATA.USER_NAME);
await expect(message).toHaveText(MESSAGES.SUCCESS_MESSAGE);
```

## 📊 Reports

### HTML Report (Built-in)

```bash
# Run tests with HTML report generation
npm run test-all-report

# Open the last report
npx playwright show-report
```

### Allure Report

```bash
# Generate Allure report
npm run generate-allure-report

# Open Allure report
npm run open-allure-report

# Or combined command
npm run test-all-report
```

### Test Failure Artifacts

When tests fail, the following are automatically saved:

- **Videos** - full test recording (`test-results/`)
- **Screenshots** - moment of failure
- **Traces** - for detailed debugging

```bash
# View trace file
npx playwright show-trace test-results/trace.zip
```

## ⚙️ Configuration

### Main Settings (playwright.config.ts)

```typescript
{
  timeout: 60000,              // Test timeout: 60 seconds
  retries: 0,                  // Retries on failure
  workers: 1,                  // Parallelism

  use: {
    headless: true,            // Headless mode
    viewport: { width: 1920, height: 1080 },
    actionTimeout: 15000,      // Action timeout: 15 seconds
    video: "retain-on-failure", // Video only on failure
    screenshot: "only-on-failure", // Screenshot only on failure
  }
}
```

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

**Built with:**

- [Playwright](https://playwright.dev/) - automation framework
- [TypeScript](https://www.typescriptlang.org/) - programming language
- [Allure](https://allurereport.org/) - reporting system
- [Faker.js](https://fakerjs.dev/) - test data generation
