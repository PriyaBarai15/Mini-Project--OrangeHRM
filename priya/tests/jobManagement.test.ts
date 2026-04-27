import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { JobTitlesPage } from '../pages/JobTitlesPage';

test.describe('Job Management Functional Tests', () => {
    
    test('Add Job and Verify Details', async ({ page }: { page: Page }) => {
        // Initialize Page Objects
        const loginPage: LoginPage = new LoginPage(page);
        const dashboardPage: DashboardPage = new DashboardPage(page);
        const jobTitlesPage: JobTitlesPage = new JobTitlesPage(page);

        //Launch and Login 
        await loginPage.navigate();

        const isLoginEnabled: boolean = await loginPage.verifyLoginButtonEnabled();
        expect(isLoginEnabled).toBeTruthy();

        await loginPage.login('Admin', 'admin123');

        //Verify Dashboard URL 
        await dashboardPage.verifyDashboardURL();
        console.log('Dashboard URL verified.');

        //Navigate to Admin > Job > Job Titles 
        await dashboardPage.goToAdmin();
        const isJobTitlesVisible: boolean = await jobTitlesPage.verifyJobTitlesOptionPresent();
        expect(isJobTitlesVisible).toBeTruthy();

        await jobTitlesPage.navigateToJobTitles();

        //Get all jobs 
        const jobs: string[] = await jobTitlesPage.getAllJobTitles();
        console.log('Available Jobs:', jobs);

        //Add Automation Tester Job with Unique Timestamp
        const uniqueJob: string = `Automation Tester ${new Date().getTime()}`;
        await jobTitlesPage.addJob(uniqueJob);

        //Assertion
        const isAdded: boolean = await jobTitlesPage.verifyJobAdded(uniqueJob);
        expect(isAdded).toBeTruthy();
        console.log(`Job "${uniqueJob}" successfully added.`);

        //Logout 
        await dashboardPage.logout();
    });
});