import {test, expect} from '@playwright/test';
import {getDateTimeLocal} from '../Utils/dateAndTime';
import { loginPage } from '../pages/loginPage';
import { createEventPage } from '../pages/createEventPage';
import { bookEventPage } from '../pages/bookEventPage';
import { eventBook } from '../pages/eventBook';
import { myBookingPage } from '../pages/myBookingPage';
import { afterBooking } from '../pages/afterBooking';
const userName = "prakashamirthalingam23@gmail.com";
const password = "Prakash@98";
const eventName = "Testing Event"
const des = "highly recomended"
const drop = "Sports"
const cityname = "Chennai"
const place = "Nehru statdium"
const rate = "200.0"
const seatCount = "500"
const baseURL = "https://eventhub.rahulshettyacademy.com/";

test("Creating one full event", async({page}) => {

let seatsBeforeBooking = 0; 
let seatsAfterBooking = 0;
let bookingRef = "";


//login page
const lp = new loginPage(page)
lp.validLogin(userName, password)
lp.goTo(baseURL)
//creating event page

const ep = new createEventPage(page)
ep.createValidEvent(eventName,des,drop,cityname,place,rate,seatCount);
// await expect(page.getByText("Browse Events →")).toBeVisible();
// await page.getByRole("button",{name: "Admin"}).click();
// await page.getByRole('navigation').getByRole('link', { name: 'Manage Events' }).click();
// await page.getByLabel("Title").fill(eventName);
// await page.getByPlaceholder("Describe the event…").fill(des)
// await page.getByLabel("Category").selectOption(drop);
// await page.getByLabel("City").fill(cityname);
// await page.getByPlaceholder("Venue name & address").fill(place);
// await page.getByLabel('Event Date & Time').fill(getDateTimeLocal(2)); 
// await page.getByLabel("Price ($)").fill(rate);
// await page.getByLabel("Total Seats").fill(seatCount);
// await page.getByRole("button", {name: "+ Add Event"}).click();
// await expect(page.getByText("Event created!")).toBeVisible();

//booking events page validation
const BE = new bookEventPage(page)
BE.bookingEvent();

// await page.getByTestId('nav-events').click();
// await expect(page.getByTestId("event-card").first()).toBeVisible();
// //console.log(await page.getByTestId("event-card").innerText())
// const count =  await page.getByTestId("event-card").count();


// for(let i = 0; i<count; i++)
// {
//     console.log(await page.getByTestId("event-card").getByRole("heading").nth(i).innerText());
//     let heading = await page.getByTestId("event-card").getByRole("heading").nth(i).innerText();
//     if (heading == eventName)
//     {
//         const locator = await page.getByTestId("event-card").nth(i);
//        //console.log(await locator.locator('span', {hasText : '500'}).innerText());
//        let temp = await locator.locator('span', {hasText : '500'}).innerText();
//        seatsBeforeBooking = parseInt(temp.match(/\d[\d,]*/)[0].replace(/,/g, ""), 10);
//        console.log(seatsBeforeBooking);
//       await locator.getByTestId("book-now-btn").click();


//     }
// }

// Booking an respective event
const BookEvent = new BookEvent(page);
BookEvent.eventBook();


// expect(await page.getByText("Book Tickets")).toBeVisible();
// expect(await expect(page.locator('#ticket-count')).toContainText('1'));
// await page.getByLabel("Full Name").fill("Prakash");
// await page.getByLabel("Email").fill(userName);
// await page.getByPlaceholder("+91 98765 43210").fill("1234567890");
// await page.getByRole("button",{name:"Confirm Booking"}).click();
// await expect(page.getByText("Booking Confirmed! 🎉")).toBeVisible();
// console.log(await page.locator(".booking-ref").innerText());
// bookingRef = await page.locator(".booking-ref").innerText();
// await page.getByRole("button", {name: "View My Bookings"}).click();

// verify in mybooking page
const mybp = new myBookingPage(page);
mybp.bookingPage();

// await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com/bookings");
// let countBook = await page.getByTestId("booking-card").count();
// await expect( page.getByTestId("booking-card").first()).toBeVisible();
// let bookCount = await page.locator(".booking-ref").count();

// for (let i = 0; i<bookCount; i++)
// {
//     if ((await page.locator(".booking-ref").nth(i).innerText()) == bookingRef)
//     {
//         expect( await page.getByTestId("booking-card").getByRole("heading").nth(i).innerText()).toContain(eventName);
//         console.log("done")
//     }

    
// }
// await page.getByTestId('nav-events').click();

// seat reduction validation in evets page
const afterB = new afterBooking(page)
afterB.afterBookigvalidation();
// await expect(page.getByTestId("event-card").first()).toBeVisible();
// const countlater =  await page.getByTestId("event-card").count();


// for(let i = 0; i<count; i++)
// {
//     console.log(await page.getByTestId("event-card").getByRole("heading").nth(i).innerText());
//     let heading = await page.getByTestId("event-card").getByRole("heading").nth(i).innerText();
//     if (heading == eventName)
//     {
//         const locator = await page.getByTestId("event-card").nth(i);
//        //console.log(await locator.locator('span', {hasText : '500'}).innerText());
//        let temp = await locator.getByText(/seats? (available|left)/).innerText();
//        seatsAfterBooking = parseInt(temp.match(/\d[\d,]*/)[0].replace(/,/g, ""), 10);
//        console.log(seatsAfterBooking);
      


//     }
// }
// await page.screenshot({ path: 'screenshots/home.png' });
// await expect(seatsAfterBooking).toBe(seatsBeforeBooking-1);
// await page.pause();
 });



