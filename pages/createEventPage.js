import { expect } from "@playwright/test";
import { getDateTimeLocal } from "../Utils/dateAndTime";

export class createEventPage {
/** @param {import('@playwright/test').Page} page */
constructor (page)
{
    this.browseEventButton = page.getByText("Browse Events →");
    this.adminButton = page.getByRole("button",{name: "Admin"});
    this.manageEventButton = page.getByRole('navigation').getByRole('link', { name: 'Manage Events' });
    this.titleFeild = page.getByLabel("Title");
    this.eventDescription = page.getByPlaceholder("Describe the event…");
    this.categoryDropdown = page.getByLabel("Category");
    this.cityfeild = page.getByLabel("City");
    this.venue = page.getByPlaceholder("Venue name & address");
    this.time  = page.getByLabel('Event Date & Time');
    this.price = page.getByLabel("Price ($)");
    this.seats = page.getByLabel("Total Seats");
    this.addEventButton = page.getByRole("button", {name: "+ Add Event"});
    this.successMessage = page.getByText("Event created!");
    this.page = page;
}

async createValidEvent(eventName,des,drop,cityname,place,rate,seatCount) 
{
    await this.browseEventButton.isVisible();
    //await this.page.waitForLoadState('networkidle');
    await this.adminButton.click();
    await expect(this.manageEventButton).toBeVisible();
    await this.page.waitForLoadState('networkidle');
   await this.manageEventButton.click();
    await this.page.waitForLoadState('networkidle');
   await expect(this.page).toHaveURL("https://eventhub.rahulshettyacademy.com/admin/events")
    await this.titleFeild.fill(eventName);
    await this.eventDescription.fill (des);
    await this.categoryDropdown.selectOption(drop)
    await this.cityfeild.fill(cityname)
    await this.venue.fill(place)
    await this.time.fill(getDateTimeLocal(2));
    await this.price.fill(rate);
    await this.seats.fill(seatCount);
    await this.addEventButton.click();
    await expect(this.successMessage).toBeVisible();


}






}
