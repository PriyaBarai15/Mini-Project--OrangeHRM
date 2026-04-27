import { Page, Locator, expect } from '@playwright/test';

export class DashboardPage {
    readonly page: Page;
    readonly adminTab: Locator;
    readonly userDropdown: Locator;
    readonly logoutBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.adminTab = page.getByRole('link', { name: 'Admin' });
        this.userDropdown = page.locator('.oxd-userdropdown-tab');
        this.logoutBtn = page.getByRole('menuitem', { name: 'Logout' });
    }

    async verifyDashboardURL(): Promise<void> {
        await this.page.waitForURL(/.*dashboard/);
        await expect(this.page).toHaveURL(/.*dashboard/);
    }

    async goToAdmin(): Promise<void> {
        await this.adminTab.click();
    }

    async logout(): Promise<void> {
        await this.userDropdown.click();
        await this.logoutBtn.click();
    }
}