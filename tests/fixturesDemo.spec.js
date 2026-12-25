const {test,expect, request} = require('@playwright/test');
const {customtest}= require('../utils/fixtures.js');
//const { AfterAll } = require('@cucumber/cucumber');

//login to application/create order & verify if order is created 
customtest("Fixtures Demo" ,async({authenticatedPage, createOrder})=>
{
    authenticatedPage.goto("https://rahulshettyacademy.com/client");

    //click on my orders
    await authenticatedPage.locator("button[routerlink*='myorders']").click();
    await authenticatedPage.locator("tbody").waitFor();
    //below step grabs the order id and checks if its visible
    await expect(authenticatedPage.getByText(createOrder.orderId)).toBeVisible();
    

}
);