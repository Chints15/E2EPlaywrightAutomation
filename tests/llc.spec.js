import {test, expect} from '@playwright/test';

test( "Playwright Special Locators", async ({page}) => {

    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    //Using getByLabel, click() orcheck() both can be used
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    //for radio button
    await page.getByLabel("Employed").check();
    //for drop down
    await page.getByLabel("Gender").selectOption("Female");
  //  await page.pause();

  await page.getByPlaceholder("Password").fill("abc123");

  //we need to give role of element like if it is a button
  //if there are multiple buttons, need to specify name of the button via {name:'submit'}
  await page.getByRole("button",{name:'Submit'}).click();
  await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
  await page.getByRole("link",{name:'Shop'}).click();
  //app-card has 4 matching elements but we can choose our element using filter()
  await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();

}
);



test( "Playwright Test level timeout", async ({page}) => {

  //if only specific test takes some more time than the time specified in config
  //we can specify timeout value for this test
  test.setTimeout(60000);
  //override expect
    const slowExpect = expect.configure({timeout:9000});

    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    //Using getByLabel, click() orcheck() both can be used
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    //for radio button
    await page.getByLabel("Employed").check();
    //for drop down
    await page.getByLabel("Gender").selectOption("Female");
  //  await page.pause();

  await page.getByPlaceholder("Password").fill("abc123");

  //we need to give role of element like if it is a button
  //if there are multiple buttons, need to specify name of the button via {name:'submit'}
  await page.getByRole("button",{name:'Submit'}).click();

  //here takes default 5s
  await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
  await page.getByRole("link",{name:'Shop'}).click({timeout:15000});
  //app-card has 4 matching elements but we can choose our element using filter()
  await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();

}
);