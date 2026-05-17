import { test, expect } from '../../fixture/baseFixture';
import userData from '../../test_data/userData.json';

test('TC-14 UI and API Account Match', async ({loginPage,openAccountPage,accountAPI,page}) => {
    await loginPage.goto();
    await loginPage.login('john', 'demo');
    await openAccountPage.openAccountPage();
    await openAccountPage.createSavingsAccount();
    await expect(page.locator('#openAccountResult')).toContainText('Account Opened!');
    const response = await accountAPI.getAccountDetails('13677');
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    console.log(responseBody);
    expect(responseBody.id).toBe(13677);
    expect(responseBody.type).toBeTruthy();
    expect(responseBody.balance).toBeGreaterThanOrEqual(0);
});

test('TC-15 Instant API Validation', async ({loginPage,openAccountPage,accountAPI,page}) => {
    await loginPage.goto();
    await loginPage.login('john', 'demo');
    await openAccountPage.openAccountPage();
    await openAccountPage.createSavingsAccount();
    await expect(page.locator('#openAccountResult')).toContainText('Account Opened!');
    const response = await accountAPI.getAccountDetails('13344');
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    console.log(responseBody);
    expect(responseBody.id).toBe(13344);
});

test('TC-16 Multiple Account Validation', async ({loginPage,openAccountPage,accountAPI,page}) => {
    await loginPage.goto();
    await loginPage.login('john', 'demo');
    await openAccountPage.openAccountPage();
    await openAccountPage.createSavingsAccount();
    await expect(page.locator('#openAccountResult')).toContainText('Account Opened!');
    await openAccountPage.openAccountPage();
    await openAccountPage.createCheckingAccount();
    await expect(page.locator('#openAccountResult')).toContainText('Account Opened!');

    const response = await accountAPI.getAccountDetails('13677');
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    console.log(responseBody);
    expect(responseBody.id).toBe(13677);
    expect(responseBody.type).toBeTruthy();
    expect(responseBody.balance).toBeGreaterThanOrEqual(0);
});