const {test}= require('@playwright/test');
const {customtest}= require('../utils/fixtures.js');
const fakePayLoadOrders={ data: [], message: "No Orders"};


//In the fixture.js, authenticationPage fixture helps us to login directly
// so we can directly click on order's page from this test
customtest('Network Response Intercept', async({authenticatedPage}) =>
{
    //Browser sends request -> API gives response->{hijack response}->Response renders on browser
    //the page starts listening for the resquest to fetch the response and fulfill user's response
    await authenticatedPage.route(
        'https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*',
        async route =>
        {//get actual response
            const response = await route.fetch();
            await route.fulfill({response,json: fakePayLoadOrders });
        });

    await authenticatedPage.locator("button[routerlink*='myorders']").click();
    //wait till response, waits till response is received
    await authenticatedPage.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
    console.log(await authenticatedPage.locator(".mt-4").textContent());

});