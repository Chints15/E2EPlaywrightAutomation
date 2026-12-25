class DashboardPage
{

    constructor(page)
    {   this.page;
        this.products=page.locator(".card-body");
        this.productsTexts= page.locator(".card-body b");
        this.cart=page.locator("[routerlink*='cart']");
        this.orders = page.locator("button[routerlink*='myorders']");

    }

    async searchProductAddCart(productName)
    {
        await this.products.first().waitFor();
    
        const titles=this.productsTexts.allTextContents();
       console.log(titles);
    
        //ZARA COAT 3
        const size = await this.products.count();
        for(let i=0; i< size; i++)
        {
            // get the ith Name of product and compare it with the productName
                const actualProduct= await this.products.nth(i).locator("b").textContent();
    
                if(actualProduct === productName)
                {
                    // Click on the Matched ith product's Add to Cart button
                    await this.products.nth(i).locator("text= Add To Cart").click();
                    console.log("Product Added to Cart");
                    break;
                }
    
        }

    }

    async navigateToCart()
    {
         await this.cart.click();
    }

    async navigateToOrders()
    {
    await this.orders.click();
    }
}
module.exports={DashboardPage};