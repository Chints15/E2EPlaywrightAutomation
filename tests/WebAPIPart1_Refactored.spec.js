const {test, expect, request} = require('@playwright/test');
const {customtest}= require('../utils/fixtures.js');

//payload info
const loginPayload ={userEmail: "anshika@gmail.com", userPassword: "Iamking@000"};
const orderPayload={orders: [{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]}


customtest('Place the Order', async ({browser, createOrder}) =>
{

    const context = await browser.newContext();
    const page = await context.newPage();

    /* we can share the login token via JavaScript
  so using playwright we can add our javascript code
  in below code the first arg 'value' is the function & 2nd arg is the actual token
  the 2nd arg token is passed inside the 1st arg, 'value' & thats how its stored at localstoage
    */
  
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    },createOrder.token );


    await page.goto('https://rahulshettyacademy.com/client');

    //ORDER's HISTORY PAGE
// read all the order id rows & click the view button of the row having our order id

    await page.locator("button[routerlink*='myorders']").click();
   await page.locator("tbody").waitFor();
   const rows = await page.locator("tbody tr");
 
 /*
   for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (createOrder.orderId.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
      */
//instead of using for loop, using filter
        await page.locator("tbody tr")
             .filter({hasText:createOrder.orderId})
             .getByRole("button",{name: "View"}).click();

   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(createOrder.orderId.includes(orderIdDetails)).toBeTruthy();
   console.log(createOrder.orderId);

}
);