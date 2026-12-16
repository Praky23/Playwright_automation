import { expect } from "@playwright/test";

export class bookEventPage {
    /** @param {import('@playwright/test').Page} page */

    constructor (page)
    {
        this.navButton =    page.getByTestId('nav-events');
        this.firsteventCard =  page.getByTestId("event-card").first();
        this.totalEventCard =  page.getByTestId("event-card");
         this.bookNowButton =  page.getByTestId("book-now-btn");
         
         this.page = page
        

    }

    async bookingEvent(eventName)
    {
            await this.navButton.click();
            await expect(this.firsteventCard).toBeVisible();
            //console.log(await page.getByTestId("event-card").innerText())
            const count = await this.totalEventCard.count();
            
            
            for(let i = 0; i<count; i++)
            {
                console.log(await this.page.getByTestId("event-card").getByRole("heading").nth(i).innerText());
                let heading = await this.page.getByTestId("event-card").getByRole("heading").nth(i).innerText();
                if (heading == eventName)
                {
                    const locator = await this.page.getByTestId("event-card").nth(i);
                   //console.log(await locator.locator('span', {hasText : '500'}).innerText());
                   const card = this.page.getByTestId("event-card").filter({ has: this.page.getByRole("heading", { name: eventName, exact: true })});
                   let temp = await card.locator('span', {hasText : '500'}).innerText();
                  const seatsBeforeBooking = parseInt(temp.match(/\d[\d,]*/)[0].replace(/,/g, ""), 10);
                   console.log(seatsBeforeBooking);
                    await card.getByTestId("book-now-btn").click();
                    return seatsBeforeBooking
                }

            }




    }




}
