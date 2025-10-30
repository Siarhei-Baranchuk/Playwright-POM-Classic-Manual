export const PAY_BILLS_DATA = {
  PAYEE_VALUES: {
    APPLE: "Apple",
    SPRINT: "Sprint",
    BANK_OF_AMERICA: "Bank of America",
    WELLS_FARGO: "Wells Fargo",
  },
  PAYEE_DETAILS_TEXT: "Apple account",
  NEW_PAYEE: {
    NAME: "New Payee Name",
    ADDRESS: "New Payee Address",
    ACCOUNT: "New Payee Account",
    DETAILS: "New Payee Details",
  },
  ALERT_MESSAGES: {
    PAYMENT_SUCCESS: "The payment was successfully submitted.",
    NEW_PAYEE_SUCCESS: (payeeName: string) => `The new payee ${payeeName} was successfully created.`,
    PURCHASE_CURRENCY_SUCCESS: "Foreign currency cash was successfully purchased.",
  },
};

export const TRANSFER_FUNDS_DATA = {
  HEADING_TEXT: "Transfer Money & Make Payments",
  SUCCESS_MESSAGE: "You successfully submitted your transaction.",
};

export const ACCOUNT_ACTIVITY_DATA = {
  TRANSACTION_TYPES: {
    ANY: "Any",
    DEPOSIT: "DEPOSIT",
    WITHDRAWAL: "WITHDRAWAL",
  },
};
