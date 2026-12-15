import {test, expect} from '@playwright/test';
import { count } from 'node:console';

test ("Radio button", async({page}) => {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await await page.locator("label").filter({ hasText: "Radio3" }).locator(".radioButton").click();
    console.log(await page.locator("label").filter({ hasText: "Radio2" }).locator(".radioButton").isChecked())
    await expect(page.locator("label").filter({ hasText: "Radio2" }).locator(".radioButton")).not.toBeChecked();

    await page.pause();

})

test("suggestion fields", async({page}) => {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await page.getByPlaceholder("Type to Select Countries").fill("IND");
    await expect(page.locator('#ui-id-1')).toBeVisible();
    const total = await page.locator('#ui-id-1').locator(".ui-menu-item-wrapper").count();
    console.log(total);
    for(let i =0; i<total; i++)
    {
        let temp =await page.locator('#ui-id-1').locator(".ui-menu-item-wrapper").nth(i).innerText();
        if (temp === "India")
        {
            await page.locator('#ui-id-1').locator(".ui-menu-item-wrapper").nth(i).click();
        }
    }

    await page.pause();
})

test("select dropdown", async({page})=>{
     await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
     await page.locator("#dropdown-class-example").selectOption("Option2");
     const option =  await page.locator("#dropdown-class-example");
     console.log(await option.inputValue());
     const words = await option.inputValue();
     await expect(words).toBe("option2")
     await page.pause();
})

test("checkbox example", async({page})=>{
     await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
     await page.locator("#checkBoxOption1").click();
     await expect(page.locator("#checkBoxOption1")).toBeChecked();
      expect(await page.locator("#checkBoxOption2").isChecked()).toBeFalsy();
     await page.locator("#checkBoxOption3").click();
     await expect(page.locator("#checkBoxOption3")).toBeChecked();
    //  await page.
    //  await page.pause();
})

test("new window and new tab", async({context,page}) => {

await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

const [newPage] = await Promise.all([
        context.waitForEvent("page"),
        page.getByRole("link", {name : "Open Tab"}).click()
])
console.log(newPage.url());
console.log(await newPage.title());
await page.bringToFront();
console.log(await page.title());

})


test("alert handling", async ({page})=> {

await page.goto("https://rahulshettyacademy.com/AutomationPractice/");    
await page.once("dialog", async dialog => {

await dialog.dismiss();
console.log(await dialog.message());
})
await page.locator("#alertbtn").click();

})

test("mouse hover", async({page})=> {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await page.setViewportSize({width:1920, height:1080 })
    await page.getByRole("button", {name: "Mouse Hover"}).hover();
    await page.screenshot(
        {
            path: 'screenshots/mouse-hover.png'
        }
    );
     expect(await page.locator(".mouse-hover-content")).toBeVisible();
     await page.getByRole("link", {name : "Top"}).click();
     
})

test("web table ", async({page}) => {

     await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
     const tr = await page.locator("(//table[@id='product'])[1]//tbody//tr").count();
     console.log(tr);
     //const main = await page.locator(`//table[@id='product']//tbody//tr[${i}]`);
     for(let i=1; i<=tr; i++)
     {
        let temp =await page.locator(`//table[@id='product']//tbody//tr[${i}]//td[2]`).first().innerText();
        if (temp === "Learn JMETER from Scratch - (Performance + Load) Testing Tool")
        {
           console.log(await page.locator(`//table[@id='product']//tbody//tr[${i}]//td[2]/preceding-sibling::td`).first().innerText());
            console.log(await page.locator(`//table[@id='product']//tbody//tr[${i}]//td[2]/following-sibling::td`).first().innerText());
        }
     }

})

test("frame locator", async({page}) => {

        await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
     const frame =   await page.frameLocator("#courses-iframe");
     console.log(await frame.locator("(//div[@class = 'header-top']//li)[1]").innerText());
      await page.getByRole("button", {name: "Mouse Hover"}).hover();
    await page.getByRole("link", {name : "Top"}).click();
})

test("dynamic table", async ({page})=> {

    const browsername = "Firefox";
    let output = ""
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator("#taskTable").isVisible();
    const count = await page.locator("//table[@id = 'taskTable']//tbody//tr").count();
   // const out = await page.locator("//table[@id = 'taskTable']//tbody//tr//td").first().innerText;
    for(let i = 1; i<=count; i++)
    {
        const bow = await page.locator(`//table[@id = 'taskTable']//tbody//tr[${i}]//td[1]`).innerText();
        
        if (bow == browsername)
    {
       output =  await page.locator(`//table[@id = 'taskTable']//tbody//tr[${i}]//td[contains(text(), '%')]`).innerText();
    }
    }
    console.log(output);

    

    await page.pause();   






})



