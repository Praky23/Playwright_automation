import { expect } from "@playwright/test";
import { getDateTimeLocal } from "../Utils/dateAndTime";

export class myBookingPage{
/** @param {import('@playwright/test').Page} page */

constructor (page)
{
    this.countBook= page.getByTestId("booking-card");
    this.bookCount = page.locator(".booking-ref");
    this.page = page;
}

async bookingPage(bookingRef, eventName)
{
    await expect(this.page).toHaveURL("https://eventhub.rahulshettyacademy.com/bookings");

    let countBook = await this.countBook.count();
    await expect(this.countBook.first()).toBeVisible();
    let bookCount = await this.bookCount.count();

    for (let i = 0; i<bookCount; i++)
{
    if ((await this.bookCount.nth(i).innerText()) == bookingRef)
    {
        expect( await this.countBook.getByRole("heading").nth(i).innerText()).toContain(eventName);
        console.log("done")
    }

    
}
await this.page.getByTestId('nav-events').click();

}
}