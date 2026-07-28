import {test,expect,Locator} from "@playwright/test"


test("New Tab Practice",async({page,context})=>{

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    const Freeacess= page.locator("[href*=documents-request]")

    const [newpage]=await Promise.all(
        [context.waitForEvent('page'),
        Freeacess.click()]
    )
    //await newpage.waitForLoadState()

    const text =await newpage.locator(".red").textContent()
    console.log(await newpage.locator(".red").textContent())
    const arraytext=text.split("@")
    const arraytext2=arraytext[1].split(" ")

    console.log("First Array:",arraytext[0])
    console.log("second Array:",arraytext[1])

    console.log("Arrary text of 2 :-",arraytext2[0])


    
})