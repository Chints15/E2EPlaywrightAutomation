const assert = require('assert')
const {POManager} = require('../../pageobjects/POManager');
const { Given,When, Then } = require('@cucumber/cucumber')
const { expect}= require('@playwright/test');
const {chromium }= require('playwright');


Given('a login to ecommerce application with {string} and {string}', {timeout: 100*1000},async function (username, password) {
  
    const products = await this.page.locator(".card-body");
    const loginPage= this.poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(username,password);
});

When('Add {string} to Cart', async function (productName) {
  
   this.dashboardPage= this.poManager.getDashboardPage();
    await this.dashboardPage.searchProductAddCart(productName);
    await this.dashboardPage.navigateToCart();
});

Then('Verify {string} is displayed in the Cart',async function (productName) {
 
     const cartPage = this.poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(productName);
    await cartPage.Checkout();
});

When('Enter valid details and Place the Order', async function () {
  
  const ordersReviewPage = this.poManager.getOrdersReviewPage();
    await ordersReviewPage.searchCountryAndSelect("ind","India");
    this.orderId = await ordersReviewPage.SubmitAndGetOrderId();
   console.log(this.orderId);
});

Then('Verify order is present in OrderHistory Page', async function () {
  
  await this.dashboardPage.navigateToOrders();
   const ordersHistoryPage = this.poManager.getOrdersHistoryPage();
   await ordersHistoryPage.searchOrderAndSelect(this.orderId);
   expect(this.orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
});



Given('a login to ecommerce2 application with {string} and {string}',async function (username, password) {
  // Write code here that turns the phrase above into concrete actions
  const usernamelocator = this.page.locator("#username");
    const signInBtn = this.page.locator("#signInBtn");
  await this.page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    //get title
    console.log(await this.page.title());
    await usernamelocator.fill(username);
    await this.page.locator("[name='password']").fill(password);
    await signInBtn.click();
});


Then('Verify error message is displayed', async function () {
  // Write code here that turns the phrase above into concrete actions
  console.log(await this.page.locator("[style*='block']").textContent());
    await expect(this.page.locator("[style*='block']")).toContainText("Incorrect");
});
