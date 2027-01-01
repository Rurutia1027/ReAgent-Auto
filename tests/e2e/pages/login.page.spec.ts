import { expect, test } from "@playwright/test";
import {e2eCredentials} from "../../../src/helpers/env"; 
import { LoginPage } from "../../../src/pages/login.page"; 

test.describe("Login Page Scope Tests", () => {
    test("verify login page is loaded", async ({page}) => {
        const loginPage = new LoginPage(page); 

        await expect(page).toHaveURL(/\/login$/);
        // check heading on login page is visible 
        await expect(loginPage.heading).toBeVisible(); 
        // check submit button on login page is visible 
        await expect(loginPage.submitButton).toBeVisible();  
    }); 

    test("redirects unauthenticated users from chat to login page", async ({page}) => {
        const loginPage = new LoginPage(page); 


        // direct go to chat page 
        await page.goto("/chat"); 
        // verify user is interrupted and redirected to login page 
        await expect(page).toHaveURL(/\/login$/); 
        // verify login page inner components are visible too 
        await expect(loginPage.heading).toBeVisible(); 
        await expect(loginPage.submitButton).toBeVisible(); 
    }); 
}); 