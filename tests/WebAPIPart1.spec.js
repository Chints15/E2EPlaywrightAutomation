const {test, expect, request} = require('@playwright/test');


//payload info
const loginPayload ={userEmail: "anshika@gmail.com", userPassword: "Iamking@000"};
const orderPayload={orders: [{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]}

//so that we can access it globally and share across pages
//as we are not initializing variable so we are using let datatype
let token; 
let orderId;


test.beforeAll( async ()=>
{
 
    //same way we did for browser
    const apiContext= await request.newContext();
//sending endpoint as 1st argument & payload as 2nd argument shared via data
    const loginResponse= await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login", 
       { 
        data:loginPayload
        }  )
        expect(loginResponse.ok()).toBeTruthy();
        const loginResponseJson= await loginResponse.json();
        token= loginResponseJson.token;
        console.log(token);


        //order id token extraction
    const orderResponse= await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
        {
            data: orderPayload,
            headers: {
                        'Authorization': token,
                        'Content-Type': 'application/json'
                     }
        })

        const orderResponseJson= await orderResponse.json();
        console.log(orderResponseJson);
        orderId = orderResponseJson.orders[0];

});

test('Place the Order', async ({browser}) =>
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
    },token );

    
    //const email="anshika@gmail.com"

    await page.goto('https://rahulshettyacademy.com/client');


    //ORDER's HISTORY PAGE

    await page.locator("button[routerlink*='myorders']").click();
   await page.locator("tbody").waitFor();
   const rows = await page.locator("tbody tr");
 
 
   for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (orderId.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();
   console.log(orderId);

}
);