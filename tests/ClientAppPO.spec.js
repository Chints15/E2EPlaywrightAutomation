const {test,expect} = require('@playwright/test');
const {customtest} = require('../utils/test-base');
//importing class
const {POManager} = require('../pageobjects/POManager');
//convert below json to javascript
// convert json=> string then convert string to -> javascript obj
const dataset=JSON.parse(JSON.stringify(require("../utils/placeorderTestData.json")));


for(const data of dataset)
{
test(`@Web Place Order Test for ${data.productName}`, async ({browser}) =>
{
    
    const context = await browser.newContext();
    const page = await context.newPage();
    const poManager= new POManager(page);
   
    const products = await page.locator(".card-body");

    const loginPage= poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(data.username,data.password);
   
    const dashboardPage= poManager.getDashboardPage();
    await dashboardPage.searchProductAddCart(data.productName);
    await dashboardPage.navigateToCart();

   const cartPage = poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(data.productName);
    await cartPage.Checkout();

    const ordersReviewPage = poManager.getOrdersReviewPage();
    await ordersReviewPage.searchCountryAndSelect("ind","India");
    const orderId = await ordersReviewPage.SubmitAndGetOrderId();
   console.log(orderId);
   await dashboardPage.navigateToOrders();
   const ordersHistoryPage = poManager.getOrdersHistoryPage();
   await ordersHistoryPage.searchOrderAndSelect(orderId);
   expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();

}
);
}

customtest(`@Web Client App Login using Custom Fixture`, async ({browser,testDataForOrder}) =>
{ 
    const context = await browser.newContext();
    const page = await context.newPage();
    const poManager= new POManager(page);
   
    const products = await page.locator(".card-body");

    const loginPage= poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(testDataForOrder.username,testDataForOrder.password);
   
    const dashboardPage= poManager.getDashboardPage();
    await dashboardPage.searchProductAddCart(testDataForOrder.productName);
    await dashboardPage.navigateToCart();

   const cartPage = poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(testDataForOrder.productName);
    await cartPage.Checkout();
}
);
