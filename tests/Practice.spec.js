import{test,expect,Locator} from "@playwright/test"


test("Login",async ({page,})=>{

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")

    await page.locator(".login-wrapper-footer-text").click()
    await page.locator("#firstName").fill("Mohan Babu")
    await page.locator('[placeholder="Last Name"]').fill("Baskaran")
    await page.locator('[type="email"]').fill("mohanbabubaskaran@gmail.com")
    await page.locator("#userMobile").fill("9080388241")
    await page.locator('[value="Male"]').check()
    await page.locator("#userPassword").fill("Mb@9080388241")
    await page.locator("#confirmPassword").fill("Mb@9080388241")
    await page.locator('[type="checkbox"]').check()
    await page.locator('[value="Register"]').click()
    await page.locator(".login-wrapper-footer-text").click()
    await page.locator('[type="email"]').fill("mohanbabubaskaran@gmail.com")
    await page.locator("#userPassword").fill("Mb@9080388241")
    await page.locator('[value="Login"]').click()
    console.log(await page.locator (".card-body b").first().textContent())



})