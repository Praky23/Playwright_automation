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

// let seatsBeforeBooking = 0; 
let  seatsAfterBooking = 0;
let bookingRef = "";


//login page
const lp = new loginPage(page)
await lp.goTo(baseURL)
await lp.validLogin(userName, password)

//creating event page

const ep = new createEventPage(page)
await ep.createValidEvent(eventName,des,drop,cityname,place,rate,seatCount);


//booking events page validation
const BE = new bookEventPage(page)
const seatsBeforeBooking = await BE.bookingEvent(eventName);


// Booking an respective event
const bookEvent = new eventBook(page);
await bookEvent.eventBook(userName);

// verify in mybooking page
const mybp = new myBookingPage(page);
await mybp.bookingPage(bookingRef, eventName);


// seat reduction validation in evets page
const afterB = new afterBooking(page)
await afterB.afterBookigvalidation(eventName,seatsAfterBooking,seatsBeforeBooking);
 });



