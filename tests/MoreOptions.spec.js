const {test,expect} = require('@playwright/test');
//import {test, expect} from require('@playwright/test');
//test
test.describe.configure({mode:'parallel'});
test('@Web Handle Scenarios', async ({page}) =>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();

    //ALERTS
    //page.on() helps to listen to events, and handle them via accept()) & dismiss() functions
    page.on('dialog', dialog=> dialog.accept());
    await page.locator("#confirmbtn").click();

    //hover
    await page.locator("#mousehover").hover();

    //Iframes
    //switch to frames via frameLocator()
    const framePage= page.frameLocator("#courses-iframe");
    // if we get 2 elements and only one is visible we can use :visible to get the element
    await framePage.locator("li a[href*='lifetime-access']:visible").click();
    const textCheck= await framePage.locator(".text h2").textContent();
    console.log(textCheck.split(" ")[1]);
}
);

test("Screenshot & Visual comparison", async({page})=>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await expect(page.locator("#displayed-text")).toBeVisible();
    //take partial screenshot of a locator
    await page.locator("#displayed-text").screenshot({path: 'partialScreenshot.png'})
    await page.locator("#hide-textbox").click();
    //complete page screenshot
    await page.screenshot({path: 'screenshot.png'});
    await expect(page.locator("#displayed-text")).toBeHidden();
}
);

//take screenshot -> store -> next day take screenshot again & compare with yesterday's
test('Visual Test', async({page})=>
{
    await page.goto('https://www.google.com/');
    expect(await page.screenshot()).toMatchSnapshot('landing.png');
})