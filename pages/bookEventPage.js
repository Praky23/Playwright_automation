import { expect } from "@playwright/test";

export class bookEventPage {
    /** @param {import('@playwright/test').Page} page */

    constructor (page)
    {
        this.navButton =    page.getByTestId('nav-events');
        this.firsteventCard =  page.getByTestId("event-card").first();
        this.totalEventCard =  page.getByTestId("event-card").count();
         this.bookNowButton =  getByTestId("book-now-btn");

    }

    async bookingEvent()
    {
            await this.navButton.click();
            await expect(this.firsteventCard).toBeVisible();
            //console.log(await page.getByTestId("event-card").innerText())
            const count = this.totalEventCard;
            
            
            for(let i = 0; i<count; i++)
            {
                console.log(await page.getByTestId("event-card").getByRole("heading").nth(i).innerText());
                let heading = await page.getByTestId("event-card").getByRole("heading").nth(i).innerText();
                if (heading == eventName)
                {
                    const locator = await page.getByTestId("event-card").nth(i);
                   //console.log(await locator.locator('span', {hasText : '500'}).innerText());
                   let temp = await locator.locator('span', {hasText : '500'}).innerText();
                   seatsBeforeBooking = parseInt(temp.match(/\d[\d,]*/)[0].replace(/,/g, ""), 10);
                   console.log(seatsBeforeBooking);
                  await locator.this.bookNowButton.click();
            
            
                }

            }




    }




}
