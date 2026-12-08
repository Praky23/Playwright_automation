import { expect } from "@playwright/test";
import { getDateTimeLocal } from "../Utils/dateAndTime";

export class eventBook{
/** @param {import('@playwright/test').Page} page */

constructor (page){
    this.bookticket =  page.getByText("Book Tickets");
    this.ticketCount =  expect(page.locator('#ticket-count'));
    this.fullName = page.getByLabel("Full Name");
    this.emailfield = page.getByLabel("Email");
    this.phNumber = page.getByPlaceholder("+91 98765 43210");
    this.confirmBtn = page.getByRole("button",{name:"Confirm Booking"});
    this.sucessMsg = page.getByText("Booking Confirmed! 🎉");
    this.bookRef = page.locator(".booking-ref");
    this.viewMyBooking  = page.getByRole("button", {name: "View My Bookings"});

    }

    async eventBook() {
        expect(await this.bookticket).toBeVisible();
        expect(await expect(this.ticketCount).toContainText('1'));
        await this.fullName.fill("Prakash");
        await this.emailfield.fill(userName);
        await this.phNumber.fill("1234567890");
        await this.confirmBtn.click();
        await expect(this.sucessMsg).toBeVisible();
        console.log(await this.bookRef.innerText());
        bookingRef = await this.bookRef.innerText();
        await this.viewMyBooking.click();
              
    }

    




}
