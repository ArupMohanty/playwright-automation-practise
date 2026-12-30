const { test, expect } = require("@playwright/test");

test('Rahul Shetty Academy Login Page Test', async ({page}) => 
{

//const context = await browser.newContext();
//const page = await context.newPage();
const userName = page.locator('#username');
const userPassword = page.locator("[type='password']");
const signIn = page.locator("#signInBtn");
const firstItemAfterLogin = page.locator(".card-body a");

await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
console.log (await page.title());
await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
await userName.fill("rahulshetty");
await userPassword.fill("learning");
await signIn.click();
console.log(await page.locator("[style*='block']").textContent());
await expect(page.locator("[style*='block']")).toContainText('Incorrect');
await userName.fill("");
await userName.fill("rahulshettyacademy");
await userPassword.fill("Learning@830$3mK2");
await signIn.click();
console.log (await firstItemAfterLogin.nth(0).textContent());
console.log (await firstItemAfterLogin.last().textContent());
console.log (await firstItemAfterLogin.allTextContents());

});
