
export class loginPage {
        /** @param {import('@playwright/test').Page} page */
    constructor(page)
    {
        this.username = page.getByPlaceholder("you@email.com");
        this.password = page.getByLabel("Password");
        this.signInButton = page.getByRole("button", {name: "Sign In"})
        this.page = page
    }

async goTo(baseURL)
{
    await this.page.goto(baseURL)
}
async validLogin(userName, password)
{
await 
await this.username.fill(userName);
await this.password.fill(password);
await this.signInButton.click();
}

}


