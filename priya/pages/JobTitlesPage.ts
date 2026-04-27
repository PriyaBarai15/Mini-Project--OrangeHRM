import { Page, Locator } from '@playwright/test';

export class JobTitlesPage {
    readonly page: Page;
    readonly jobMenu: Locator;
    readonly jobTitlesMenu: Locator;
    readonly addButton: Locator;
    readonly jobTitleInput: Locator;
    readonly saveButton: Locator;
    readonly successToast: Locator;
    readonly validationMsg: Locator;

    constructor(page: Page) {
        this.page = page;
        this.jobMenu = page.locator('span').filter({ hasText: 'Job' });
        this.jobTitlesMenu = page.getByRole('menuitem', { name: 'Job Titles' });
        this.addButton = page.getByRole('button', { name: ' Add' });
        this.jobTitleInput = page.locator('div')
            .filter({ hasText: /^Job Title$/ })
            .locator('input');
        this.saveButton = page.getByRole('button', { name: 'Save' });
        this.successToast = page.getByText('Successfully Saved');
        this.validationMsg = page.locator('.oxd-input-group__message');
    }

    async verifyJobTitlesOptionPresent(): Promise<boolean> {
        await this.jobMenu.click();
        await this.jobTitlesMenu.waitFor({ state: 'visible' });
        return await this.jobTitlesMenu.isVisible();
    }

    async navigateToJobTitles(): Promise<void> {
        await this.jobTitlesMenu.click();
    }

    async getAllJobTitles(): Promise<string[]> {
        return await this.page.locator('.oxd-table-cell:nth-child(2)').allInnerTexts();
    }

    async addJob(jobTitle: string): Promise<void> {
        await this.addButton.click();
        await this.jobTitleInput.fill(jobTitle);

        try {
            await this.saveButton.click();
            await this.successToast.waitFor({ state: 'visible', timeout: 10000 });
        } catch (error) {
            if (await this.validationMsg.isVisible()) {
                const errorText = await this.validationMsg.innerText();
                console.error(`Validation Error for "${jobTitle}":`, errorText);
            }
            throw error;
        }
    }

    async verifyJobAdded(jobTitle: string): Promise<boolean> {
        await this.page.waitForURL(/.*viewJobTitleList/);
        const jobLocator = this.page.getByText(jobTitle);
        await jobLocator.waitFor({ state: 'visible' });
        return await jobLocator.isVisible();
    }
}