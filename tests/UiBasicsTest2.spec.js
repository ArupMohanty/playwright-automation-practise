const {test,expect } = require("@playwright/test");

test ('Test various UI locators', async ({page}) => {

const userName = page.locator("#username");
const password = page.locator("#password");
const userAccess = page.locator("#usertype");
const userDropDown = page.locator(".form-control");
const checkBox = page.locator("#terms");
const signInButton = page.locator("#signInBtn");
const firstItemAfterLogin = page.locator(".card-body a");
const okButton = page.locator("#okayBtn");

await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
await userName.fill("rahulshettyacademy");
await password.fill("Learning@830$3mK2");
await userAccess.last().click();
await okButton.click();
await userDropDown.last().selectOption("consult");
await checkBox.click();
await expect (checkBox).toBeChecked();
await signInButton.click();
await expect (firstItemAfterLogin).first().toContainText('iphone X');
console.log (await firstItemAfterLogin.allTextContents());
await page.pause();


});