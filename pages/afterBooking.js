import { expect } from "@playwright/test";

export class afterBooking {
    /** @param {import('@playwright/test').Page} page */

    constructor(page)
    {
        this.eventCard = page.getByTestId("event-card");
        

    }

    
async afterBookigvalidation(){
await expect(this.eventCard).first().toBeVisible();
const countlater =  await this.eventCard.count();


for(let i = 0; i<count; i++)
{
    console.log(await this.eventCard.getByRole("heading").nth(i).innerText());
    let heading = await this.eventCard.getByRole("heading").nth(i).innerText();
    if (heading == eventName)
    {
        const locator = await this.eventCard.nth(i);
       //console.log(await locator.locator('span', {hasText : '500'}).innerText());
       let temp = await locator.getByText(/seats? (available|left)/).innerText();
       seatsAfterBooking = parseInt(temp.match(/\d[\d,]*/)[0].replace(/,/g, ""), 10);
       console.log(seatsAfterBooking);
      


    }
}
await page.screenshot({ path: 'screenshots/home.png' });
await expect(seatsAfterBooking).toBe(seatsBeforeBooking-1);
await page.pause();
};





}
