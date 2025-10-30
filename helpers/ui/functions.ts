export async function loadHomePage(page: { goto: (arg0: string) => any; }) { 
  await page.goto("https://example.com/");
}

export async function assertTitle(page: { waitForSelector: (arg0: string) => any; }) {
  await page.waitForSelector("h1");
}

export async function generateRandomNumber() {
  return Math.floor(Math.random() * 100000 + 1);
}

import crypto from "crypto";
export async function generateRandomString() {
  return crypto.randomBytes(20).toString("hex");
}
