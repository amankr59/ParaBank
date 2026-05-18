import { test, expect } from '../../fixture/baseFixture';
import userData from '../../test_data/userData.json';
test('TC-14 UI and API Account Match', async ({loginPage,openAccountPage,accountAPI,page}) => {
    await loginPage.goto();
    await loginPage.login('john', 'demo');
    await openAccountPage.openAccountPage();
    await openAccountPage.createSavingsAccount();
    await expect(page.locator('#openAccountResult')).toContainText('Account Opened!');
    const accountId =await openAccountPage.getAccountId();
    const response =await accountAPI.getAccountDetails(accountId);
    expect(response.status()).toBe(200);
    const responseBody =await response.json();
    console.log(responseBody);
    expect(responseBody.type).toBe('SAVINGS');
    expect(responseBody.balance).toBeGreaterThanOrEqual(0);
    expect(responseBody.id).toBe(Number(accountId));
});

test('TC-15 Instant API Validation', async ({loginPage,openAccountPage,accountAPI,page}) => {
    await loginPage.goto();
    await loginPage.login('john', 'demo');
    await openAccountPage.openAccountPage();
    await openAccountPage.createSavingsAccount();
    await expect(page.locator('#openAccountResult')).toContainText('Account Opened!');
    const accountId =await openAccountPage.getAccountId();
    console.log('New Account ID:', accountId);
    const response =await accountAPI.getAccountDetails(accountId);
    expect(response.status()).toBe(200);
    const responseBody =await response.json();
    console.log(responseBody);
    expect(responseBody.id).toBe(Number(accountId));
});

test('TC-16 Multiple Account Validation', async ({loginPage,openAccountPage,accountAPI,page}) => {
    await loginPage.goto();
    await loginPage.login('john', 'demo');
    await openAccountPage.openAccountPage();
    await openAccountPage.createSavingsAccount();
    await expect(page.locator('#openAccountResult')).toContainText('Account Opened!');
    const firstAccountId =await openAccountPage.getAccountId();
    console.log('First Account ID:', firstAccountId);
    await openAccountPage.openAccountPage();
    await openAccountPage.createCheckingAccount();
    await expect(page.locator('#openAccountResult')).toContainText('Account Opened!');
    const secondAccountId =await openAccountPage.getAccountId();
    console.log('Second Account ID:', secondAccountId);
    const firstResponse =await accountAPI.getAccountDetails(firstAccountId);
    expect(firstResponse.status()).toBe(200);
    const firstBody =await firstResponse.json();
    console.log(firstBody);
    expect(firstBody.id).toBe(Number(firstAccountId));
    const secondResponse =await accountAPI.getAccountDetails(secondAccountId);
    expect(secondResponse.status()).toBe(200);
    const secondBody =await secondResponse.json();
    console.log(secondBody);
    expect(secondBody.id).toBe(Number(secondAccountId));
});