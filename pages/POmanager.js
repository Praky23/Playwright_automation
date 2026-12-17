import {test, expect} from '@playwright/test';
import {getDateTimeLocal} from '../Utils/dateAndTime';
import { loginPage } from '../pages/loginPage';
import { createEventPage } from '../pages/createEventPage';
import { bookEventPage } from '../pages/bookEventPage';
import { eventBook } from '../pages/eventBook';
import { myBookingPage } from '../pages/myBookingPage';
import { afterBooking } from '../pages/afterBooking';

export class POmanager{
/** @param {import('@playwright/test').Page} page */

constructor(page){
    this.page = page;
    this.lp = new loginPage(this.page);
    this.ep = new createEventPage(this.page);
    this.BE = new bookEventPage(this.page);
    this.bookEvent = new eventBook(this.page);
    this.mybp = new myBookingPage(this.page);
    this.afterB = new afterBooking(this.page);
    
}

getloginpage()
{
    return this.lp;
}

getcreateEventPage()
{
    return this.ep;
}
getbookEventPage()
{
    return this.BE;
}
geteventBookPage()
{
    return this.bookEvent;
}
getmyBookingPage()
{
    return this.mybp;
}
getafterBookingPage()
{
    return this.afterB;
}

}

