const base= require('@playwright/test');
const {request}=require('@playwright/test');
//payload info
const loginPayload ={userEmail: "anshika@gmail.com", userPassword: "Iamking@000"};
const orderPayload={orders: [{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]}

//creating custom fixture
//export it to make it visible
exports.customtest = base.test.extend(
  {     //fixture in curly braces
    authenticatedPage: async({browser}, use)=>
    {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto("https://rahulshettyacademy.com/client");
        await page.locator("#userEmail").fill("anshika@gmail.com");
        await page.locator("#userPassword").fill("Iamking@000");
        await page.locator("[value='Login']").click();
        await page.waitForLoadState('networkidle');
        await use(page);

        //tear down
        //close db connections
        await context.close();

    },

    createOrder : async({}, use) =>
    {
        
            const apiContext= await request.newContext();
        //sending endpoint as 1st argument & payload as 2nd argument shared via data
            const loginResponse= await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login", 
               { 
                data:loginPayload
                }  ) //200,201
                
                const loginResponseJson= await loginResponse.json();
                const token= loginResponseJson.token;
                console.log(token);
        
        
            //Create Order & extarct order id, token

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
                const orderId = orderResponseJson.orders[0];

                //returning multiple fixtures
                await use({token,orderId});
    },

      testDataForOrder : {
 
    productName : 'ADIDAS ORIGINAL',
    userEmail: 'rahulshettyw@gmail.com',
     userPassword: 'Learning@830$3mK3' 
 
  }
  }
);