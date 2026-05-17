import { test, expect } from '../../fixture/baseFixture';

test('TC-01 Create Savings Account', async ({loginPage,openAccountPage,page}) => {
    await loginPage.goto();
    await loginPage.login('john', 'demo');
    await openAccountPage.openAccountPage();
    await openAccountPage.createSavingsAccount();
    await expect(page.locator('#openAccountResult')).toContainText('Account Opened!');
});

test('TC-02 Create Checking Account', async ({loginPage,openAccountPage,page}) => {
await loginPage.goto();
await loginPage.login('john', 'demo');
await openAccountPage.openAccountPage();
await openAccountPage.createCheckingAccount();
await expect(page.locator('#openAccountResult')).toContainText('Account Opened!');
    });

test('TC-03 Open Account Page Validation', async ({loginPage,openAccountPage,page}) => {
await loginPage.goto();
await loginPage.login('john', 'demo');
await openAccountPage.openAccountPage();
await expect(page).toHaveURL(/openaccount/);
await expect(page.getByRole('heading', {name: 'Open New Account'})).toBeVisible();
});