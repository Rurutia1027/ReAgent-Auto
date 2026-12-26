import { type Locator, type Page } from "@playwright/test";  

export class LoginPage {
    readonly page: Page; 
    readonly heading: Locator; 
    readonly usernameInput: Locator; 
    readonly passwordInput: Locator; 
    readonly submitButton: Locator; 
    readonly errorMessage: Locator; 

    constructor(page: Page) {
        this.page = page; 
        this.heading = page.getByText("欢迎回来"); 
        this.usernameInput = page.locator("input[autocomplete='username']"); 
        this.passwordInput = page.locator("input[autocomplete='current-password']"); 
        this.submitButton = page.getByRole("button", {name: "登录"}); 
        this.errorMessage = page.locator("form p");
    }

    async goto() {
        await this.page.goto("/login"); 
    }

    async fillUsername(username: string) {
        await this.usernameInput.fill(username);  
    }

    async fillPassword(password: string) {
        await this.passwordInput.fill(password); 
    } 

    async clearCredentials() {
        await this.usernameInput.fill("");  
        await this.passwordInput.fill("");  
    }

    async submit() {
        await this.submitButton.click();  
    }

    async login(username: string, password: string) {
        await this.fillUsername(username); 
        await this.fillPassword(password); 
        await this.submit(); 
    }
}