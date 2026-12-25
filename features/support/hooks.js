const { After, Before,AfterStep, BeforeStep, Status } = require('@cucumber/cucumber')
const {chromium }= require('playwright');
const {POManager} = require('../../pageobjects/POManager');

//executes before each scenario
Before(async function () {
  //getting all browser iniliazation code here
  console.log("Executing this before Scenario execution starts");
  this.browser = await chromium.launch({headless: true});
  const context = await this.browser.newContext();
    this.page = await context.newPage();
     this.poManager= new POManager(this.page);
});

BeforeStep( function () {
  // This hook will be executed before all steps in a scenario 
  console.log("Executing this before next step of scenario");
})

AfterStep(async function ({ result }) {
  // This hook will be executed after all steps, and take a screenshot on step failure
  if (result.status === Status.FAILED) {
    await this.page.screenshot({path: 'AfterStep.png'})
  }
  else
  {
    console.log("After Step");
  }
})

//executes after each scenario
After(async function () {
  console.log("Executing after completion of Scenario");
  await this.browser.close();
})