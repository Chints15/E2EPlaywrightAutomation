const {test,expect} = require('@playwright/test');

//COMPLETE REGISTRATION FLOW AND ASSERT ACCOUNT CREATED SUCCESSFULLY MESSAGE
    
test("Client Register", async ({browser}) =>
{
    const context= await browser.newContext();
    const page=await context.newPage();

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator(".text-reset").click();
    //enter registration details
    await page.locator("[type='firstname']").fill('Chaitanya');
    await page.locator("#lastName").fill('Nair');
    await page.locator("[type='email']").fill('chaitanya.nair3@example.com');
    await page.locator("[formcontrolname='userMobile']").fill('9876543210');
    await page.locator("[value='Male']").click();
    await page.locator("[formcontrolname='userPassword']").fill('Chaituuu@123');
    await page.locator("[formcontrolname='confirmPassword']").fill('Chaituuu@123');

    //check 18 yr old
    await page.locator("[type='checkbox']").click();
    //register
    await page.locator("[value='Register']").click();
  //  await page.locator("[name='submit']").click();
    await expect(page.getByText("Account Created Successfully")).toBeVisible();
    await page.locator("[routerlink='/auth']").click();

}
);


//UI CONTROLS
test('Select DropDownList Login', async ({browser}) =>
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
    //Locate Dropdwon
    const dropDown=await page.locator("select.form-control");
    //select option by using selectOption() inbuilt function
    await dropDown.selectOption("Consultant");
    
    //check radio button with matching class & tagName
    //<span class="checkmark"></span>
    //using nth() to select the second radio button
    await page.locator(".checkmark").nth(1).click();
    await page.locator("#okayBtn").click();

    //check if the radio box is checked or not using isChecked() or 
    console.log(await page.locator(".checkmark").nth(1).isChecked());
    await expect(page.locator(".checkmark").nth(1)).toBeChecked();

    //check the box is enabled or not using isEnabled()
    await page.locator("#terms").click();
    console.log(await page.locator("#terms").isEnabled());
    await expect( page.locator("#terms") ).toBeEnabled();

    //uncheck
    await page.locator("#terms").uncheck();
    console.log(await page.locator("#terms").isChecked());
    await expect(page.locator("#terms")).not.toBeChecked();

    //click on the link and check if it has blinkingText class using toHaveAttribute()
    const documentLink=page.locator("[href*='documents-request']");
    await expect(documentLink).toHaveAttribute("class","blinkingText");

}
);



test('Client App Login', async ({browser}) =>
{
    const context = await browser.newContext();
    const page = await context.newPage();
  
    await page.goto('https://rahulshettyacademy.com/client');
   
    await page.locator("[placeholder='email@example.com']").fill("anshika@gmail.com");
    await page.locator("[type='password']").fill("Iamking@000");
    await page.locator("#login").click();

}
);




//CHILD WINDOW HANDLING


test('Child window handling', async ({browser}) =>
{
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  
    const documentLink=page.locator("[href*='documents-request']");

    //We can make use of Promise.all() to make sure set of asynchronous tasks are completed before moving to the next step. It takes input in an array of promises and executes them parallely
    // it takes input in an array of promises and executes them parallely
    const [newPage]= await Promise.all(
    [
        //listen if any page is getting opened and get the page object
        context.waitForEvent('page'),
        documentLink.click(),
    ]
    )

     const text = await newPage.locator(".red").textContent();

     const arrayText = text.split("@");
     const email=arrayText[1].split(' ')[0];

     console.log(email);
    
    await page.locator("#username").fill(email);


}
);




test('Cart App Test Login', async ({browser}) =>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    const email="anshika@gmail.com"
    const products = await page.locator(".card-body");
    const productName= "ZARA COAT 3";

    await page.goto('https://rahulshettyacademy.com/client');
   
    await page.locator("[placeholder='email@example.com']").fill(email);
    await page.locator("[type='password']").fill("Iamking@000");
    await page.locator("#login").click();

    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();

    const titles = await page.locator(".card-body b").allTextContents();
   // console.log(titles);

    //ZARA COAT 3
    const size = await products.count();
    for(let i=0; i< size; i++)
    {
        // get the ith Name of product and compare it with the productName
            const actualProduct= await products.nth(i).locator("b").textContent();

            if(actualProduct === productName)
            {
                // Click on the Matched ith product's Add to Cart button
                await products.nth(i).locator("text= Add To Cart").click();
                console.log("Product Added to Cart");
                break;
            }

    }

    //click on cart button
    await page.locator("[routerlink*='cart']").click();

    //wait for cart products to load
    await page.locator("div li").first().waitFor();

    //assert if the product is added to cart & visible in the cart page
   const bool = await page.locator("h3:has-text('Zara Coat 3')").isVisible();

  //in below code has risk of sequencing issue of product added
  /*
  const cartProduct = await page.locator("div li h3").nth(0).textContent();
    if (cartProduct === productName)
    {
        console.log("Product is visible in the cart page");
    }   */

    expect(bool).toBeTruthy();
    console.log(bool);

    

    //CHECKOOUT SECTION
    await page.locator("text=Checkout").click();

    //delay is time to wait betweehn each key press
    await page.locator("[placeholder*='Country']").pressSequentially("india",{delay:100});

    //now to select from all options matching ind
    const dropDown= await page.locator(".ta-results");
    await dropDown.waitFor();
    //get the count of all options in the dropdown
    const optionsCount= await dropDown.locator("button").count();
    
    // traverse through each option and check if it matches India and click on it using for each loop
    for(let i=0;i<optionsCount; i++)
    {
        const text = await dropDown.locator("button").nth(i).textContent();
        if(text===" India")
        {
            await dropDown.locator("button").nth(i).click();
            console.log(text);
            break;
        }
    }

    expect(page.locator("div label")).toHaveText(email);
    
    //place order
    await page.locator(".action__submit").click();


    await page.locator(".hero-primary").waitFor();
    const thanks=await page.locator(".hero-primary").textContent();    
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");

    //FETCH OUR ORDER ID
     // here we get | 6b268506e8731b3270e59a69 | need to extract only numerical value

    const orderId= await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderId); 
    const expectedOrderId = orderId.split("|")[1].trim();
    console.log(expectedOrderId);

    //ORDER's HISTORY PAGE

    await page.locator("button[routerlink*='myorders']").click();
   await page.locator("tbody").waitFor();
   const rows = await page.locator("tbody tr");
 
 
   for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (orderId.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();
   console.log(expectedOrderId);

}
);