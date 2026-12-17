import {test, expect} from '@playwright/test';
import {getDateTimeLocal} from '../Utils/dateAndTime';
import { loginPage } from '../pages/loginPage';
import { createEventPage } from '../pages/createEventPage';
import { bookEventPage } from '../pages/bookEventPage';
import { eventBook } from '../pages/eventBook';
import { myBookingPage } from '../pages/myBookingPage';
import { afterBooking } from '../pages/afterBooking';
import testData from '../Utils/testdata.json' with { type: 'json' };

import { POmanager } from '../pages/POmanager';



test("Creating one full event", async({page}) => {

// let seatsBeforeBooking = 0; 
let  seatsAfterBooking = 0;
let bookingRef = "";

const ob = new POmanager(page);


//login page
const lp = ob.getloginpage()
await lp.goTo(process.env.BASE_URL_QA)
await lp.validLogin(process.env.USERNAME_QA, process.env.PASSWORD_QA)

//creating event page

const ep =ob.getcreateEventPage()
await ep.createValidEvent(testData.eventName,testData.eventName,testData.drop,testData.cityname,testData.place,testData.rate,testData.seatCount);


//booking events page validation
const BE =ob.getbookEventPage()
const seatsBeforeBooking = await BE.bookingEvent(testData.eventName);


// Booking an respective event
const bookEvent = ob.geteventBookPage();
await bookEvent.eventBook(process.env.USERNAME_QA);

// verify in mybooking page
const mybp = ob.getmyBookingPage();
await mybp.bookingPage(bookingRef, testData.eventName);


// seat reduction validation in evets page
const afterB =ob.getafterBookingPage()
await afterB.afterBookigvalidation(testData.eventName,seatsAfterBooking,seatsBeforeBooking);
 });



