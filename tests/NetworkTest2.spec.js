const {test, expect} = require("@playwright/test");

/*
test("Security Test Intercept Request", async({page}) =>
{
        await page.goto("https://rahulshettyacademy.com/client");
        await page.locator("#userEmail").fill("rahulshettyw@gmail.com");
        await page.locator("#userPassword").fill("Learning@830$3mK3");
        await page.locator("[value='Login']").click();
        await page.waitForLoadState('networkidle');
        await page.locator(".card-body b").first().waitFor();

        //mock this request
    //Browser sends request ->{providing other user's order id}-> API gives response->Response renders on browser
    //https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6b2add61e8731b3270ee316b
    await page.route(
        "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        async route => route.continue({url:"https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6"})
    );

    await page.locator("button:has-text('View')").first().click();
    await expect(page.getByText("You are not authorized to view this order")).toBeVisible();

});

*/

test('@QW Security test request intercept', async ({ page }) => {
 
 
     //Browser send request->{}-> API gives response ->-> Response renders on browser
 
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("anshikaw@gmail.com");
    await page.locator("#userPassword").fill("Learning@830$3mK3");
    await page.locator("[value='Login']").click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
 
    await page.locator("button[routerlink*='myorders']").click();
    
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route=> route.continue({url : "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6"}) );
    await page.locator("button:has-text('View')").first().click();
 
    await expect(page.getByText("You are not authorize to view this order")).toBeVisible();
 
 
})