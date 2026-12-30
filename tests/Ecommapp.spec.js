const {test } = require("@playwright/test");

test('Ecommerce Website Test', async ({page}) =>
{

    const registerHere = page.locator(".login-wrapper-footer-text a");
    const firstName = page.locator("#firstName");
    const lastName = page.locator("#lastName");
    const email = page.locator("#userEmail");
    const phoneNumber = page.locator("#userMobile");
    const occupationDropdown = page.locator("[formcontrolname='occupation']");
    const gender = page.locator("[value='Male']");
    const password = page.locator("#userPassword");
    const confirmPassword = page.locator("#confirmPassword");
    const greaterThanEighteen = page.locator("[type='checkbox']");
    const register = page.locator("#login");


await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

await registerHere.click();
await firstName.fill("Arup");
await lastName.fill("Kumar");
await email.fill("arup.kiit@gmail.com");
await phoneNumber.fill("1234567890");
await occupationDropdown.selectOption("Engineer");
await gender.click();
await password.fill("IamKing");
await confirmPassword.fill("IamKing");
await greaterThanEighteen.click();
await page.pause();



});