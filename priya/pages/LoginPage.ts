import { Page, Locator } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.usernameInput = page.getByPlaceholder('Username');
        this.passwordInput = page.getByPlaceholder('Password');
        this.loginButton = page.locator('button[type="submit"]');
    }

     // Navigates to the OrangeHRM
    async navigate(): Promise<void> {
        await this.page.goto('https://opensource-demo.orangehrmlive.com/');
    }

    // Checks if the login button is interactive
    async verifyLoginButtonEnabled(): Promise<boolean> {
        await this.loginButton.waitFor({ state: 'visible' });
        return await this.loginButton.isEnabled();
    }

    // Performs login action
    async login(username: string, password: string): Promise<void> {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}