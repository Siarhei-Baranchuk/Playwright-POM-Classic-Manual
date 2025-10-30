import { test, expect } from "@playwright/test";
import { HomePage } from "../../PageObjects/HomePage";
import { LoginPage } from "../../PageObjects/LoginPage";
import { NavBar } from "../../PageObjects/Components/NavBar";
import { PayBillsPage } from "../../PageObjects/PayBillsPage";
import { USER_DATA, PAYEE_VALUES, NEW_PAYEE_DATA } from "../../helpers/ui/user-data";
import { MESSAGES } from "../../helpers/ui/messages";

test.describe("New Payment. Pay Bills tab.", () => {
  let homePage: HomePage;
  let loginPage: LoginPage;
  let navBar: NavBar;
  let payBillsPage: PayBillsPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    loginPage = new LoginPage(page);
    navBar = new NavBar(page);
    payBillsPage = new PayBillsPage(page);

    await homePage.openHP();
    await navBar.signInButton.click();
    await loginPage.login(USER_DATA.USER_NAME, USER_DATA.USER_PASSWORD);
    await page.waitForLoadState("networkidle");
    await payBillsPage.openPB();
  });

  test("Send new Payment (Pay Saved Payee)", async () => {
    await expect(payBillsPage.paySavedPayeeTabHeading).toBeVisible();
    // exist: PAYEE_VALUES.APPLE, PAYEE_VALUES.SPRINT,
    // PAYEE_VALUES.BANK_OF_AMERICA, PAYEE_VALUES.WELLS_FARGO
    await payBillsPage.payeeSelectOption.selectOption(PAYEE_VALUES.APPLE);
    await payBillsPage.payeeDetailButton.click();
    await expect(payBillsPage.payeeDetails).toContainText(MESSAGES.PAYEE_DETAILS_TEXT);
    await payBillsPage.accountSelectOption.selectOption("6");
    await payBillsPage.amountInput.fill("500");
    await payBillsPage.dateInput.fill(MESSAGES.DATE);
    await payBillsPage.descriptionInput.fill(MESSAGES.TEXT_MESSAGE);
    await payBillsPage.submitPaymentButton.click();
    await expect(payBillsPage.paySavedPayeeAlertMessage).toBeVisible();
    await expect(payBillsPage.paySavedPayeeAlertMessage).toHaveText(MESSAGES.PAY_SAVED_PAYEE_ALERT_MESSAGE);
  });

  test("Add New Payee", async () => {
    await payBillsPage.addNewPayeeTab.click();
    await expect(payBillsPage.addNewPayeeTabHeading).toBeVisible();

    await payBillsPage.payeeName.fill(NEW_PAYEE_DATA.NAME);
    await payBillsPage.payeeAddress.fill(NEW_PAYEE_DATA.ADDRESS);
    await payBillsPage.payeeAccount.fill(NEW_PAYEE_DATA.ACCOUNT);
    await payBillsPage.payeeDetailsNew.fill(NEW_PAYEE_DATA.DETAILS);
    await payBillsPage.addNewPayeeButton.click();
    await expect(payBillsPage.addNewPayeeAlertMessage).toBeVisible();
    await expect(payBillsPage.addNewPayeeAlertMessage).toContainText(MESSAGES.ADD_NEW_PAYEE_ALERT_MESSAGE);
  });

  test("Purchase Foreign Currency", async () => {
    await payBillsPage.purchaseForeignCurrencyTabHeading.click();
    await payBillsPage.currencySelectOption.selectOption("EUR");
    await expect(payBillsPage.sellRateMessage).toHaveText("1 euro (EUR) = 1.3862 U.S. dollar (USD)");
    await payBillsPage.purchaseCurrencyAmount.fill("500");
    await payBillsPage.dollarRadioButton.click();
    await payBillsPage.calculateCostsButton.click();
    await expect(payBillsPage.conversionAmount).toContainText("360.70 euro (EUR) = 500.00 U.S. dollar (USD)");
    await payBillsPage.purchaseButton.click();
    await expect(payBillsPage.purchaseForeignCurrencyAlertMessage).toBeVisible();
    await expect(payBillsPage.purchaseForeignCurrencyAlertMessage).toHaveText(
      MESSAGES.PURCHASE_FOREIGN_CURRENCY_ALERT_MESSAGE
    );
  });
});
