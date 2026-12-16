import { expect } from "@playwright/test";
import { bookEventPage } from "./bookEventPage";

export class afterBooking {
    /** @param {import('@playwright/test').Page} page */

    constructor(page)
    {
        this.eventCard = page.getByTestId("event-card");
        this.page = page;

    }

    
async afterBookigvalidation(eventName,seatsAfterBooking,seatsBeforeBooking){
await expect(this.eventCard.first()).toBeVisible();
const countlater =  await this.eventCard.count();


for(let i = 0; i<countlater; i++)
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
await this.page.screenshot({ path: 'screenshots/home.png' });
await expect(seatsAfterBooking).toBe(seatsBeforeBooking-1);
await this.page.pause();
};





}
