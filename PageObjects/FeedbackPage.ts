import { Locator, Page } from "@playwright/test";
import { URLS } from "../helpers/ui/urls";
import { BasePage } from "./BasePage";

export class FeedbackPage extends BasePage {
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly subjectInput: Locator;
  readonly commentTextArea: Locator;
  readonly clearButton: Locator;
  readonly submitButton: Locator;
  readonly feedbackTitle: Locator;
  readonly feedbackMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.nameInput = page.locator("#name");
    this.emailInput = page.locator("#email");
    this.subjectInput = page.locator("#subject");
    this.commentTextArea = page.locator("#comment");
    this.clearButton = page.locator("input[name='clear']");
    this.submitButton = page.locator("input[name='submit']");
    this.feedbackTitle = page.locator("#feedback-title");
    this.feedbackMessage = page.getByText("Thank you for your comments");
  }

  async openFP() {
    await this.openPage(URLS.FEEDBACK_PAGE);
  }

  async fillFeedbackForm(
    name: string,
    email: string,
    subject: string,
    comment: string,
  ) {
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
    await this.subjectInput.fill(subject);
    await this.commentTextArea.fill(comment);
  }
}

