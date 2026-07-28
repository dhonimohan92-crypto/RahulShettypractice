
import{test,expect} from "@playwright/test"

test("Loginpage",async({page})=>{
await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
await page.locator("#username").fill("rahulshettyacademy")
await page.locator(".form-control").nth(1).fill("Learning@830$3mK2")
await page.locator(".checkmark").last().click()
await page.locator("#okayBtn").click()
await page.locator("select.form-control").selectOption("Student")
await page.locator("#terms").check()
await page.locator("#signInBtn").click()
console.log(await page.locator(".card-body a").first().textContent())
})