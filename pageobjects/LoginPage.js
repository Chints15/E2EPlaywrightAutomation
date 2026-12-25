class LoginPage{

    constructor(page)
    {
        this.page=page;
        this.signInButton= page.locator("#login");
        this.userName= page.locator("[placeholder='email@example.com']");
        this.password=page.locator("[type='password']");
    }

        async goTo()
        {
            await this.page.goto('https://rahulshettyacademy.com/client');
        }

        async validLogin(username,password)
        {
            await this.userName.fill(username);
            await this.password.fill(password);
            await this.signInButton.click();
            await this.page.waitForLoadState('networkidle');
        }
}

//to make class public & available to whole framework
module.exports={LoginPage};