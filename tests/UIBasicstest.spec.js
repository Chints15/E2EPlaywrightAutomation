const {test,expect} = require('@playwright/test');

test('Browser context Playwright Test', async ({browser}) =>
{
    const context=await browser.newContext();
    const page = await context.newPage();
    
});

test('Page Playwright Test', async ({page}) =>
{
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    
}
);

test('GetTitle Playwright Test', async ({page}) =>
{
    await page.goto('https://www.google.com/');
    //get title
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");

}
);

//FETCH ALL THE TEXT CONTENTS WITHIN CLASS .card-body b AND PRINT THEM IN CONSOLE

test('Login Playwright Test', async ({browser}) =>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    const username = page.locator("#username");
    const signInBtn = page.locator("#signInBtn");
    const cardTitles = page.locator(".card-body a");

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    //get title
    console.log(await page.title());
  //css
    await username.fill("rahulshetty");
    await page.locator("[name='password']").fill("Learning@830$3mK2");
    await signInBtn.click();

    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText("Incorrect");

    await username.fill("");
    await username.fill("rahulshettyacademy");
    await signInBtn.click();

    //Parent → Any Descendant : #parent childInput
 //   console.log(cardTitles.first().textContent());
  //  console.log(cardTitles.nth(0).textContent());

    const allTitles= await cardTitles.allTextContents();
    console.log(allTitles);

}
);
    
