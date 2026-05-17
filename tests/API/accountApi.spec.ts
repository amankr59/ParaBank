import { test, expect } from '../../fixture/baseFixture';
import userData from '../../test_data/userData.json';

test('TC-08 Get Accounts API', async ({ accountAPI }) => {
    const response = await accountAPI.getAccountDetails(userData.accountID);
    expect(response.status()).toBe(200);
    const body = await response.text();
    expect(body).toContain(`<id>${userData.accountID}</id>`);
});

test('TC-09 New Account in API', async ({ accountAPI }) => {
    const response = await accountAPI.getAccountDetails(userData.accountID);
    expect(response.status()).toBe(200);
    const body = await response.text();
    console.log(body);
    await expect(body).toContain(userData.accountID);
    await expect(body).toContain('<balance>');
    await expect(body).toContain('<type>');
});

test('TC-10 API Response Data Check', async ({ accountAPI }) => {
    const response = await accountAPI.getAccountDetails(userData.accountID);
    expect(response.status()).toBe(200);
    const body = await response.text();
    console.log(body);
    await expect(body).toContain(`<id>${userData.accountID}</id>`);
    await expect(body).toContain('<balance>');
    await expect(body).toContain('<type>');
    await expect(body).not.toBeNull();
});

test('TC-11 Account ID Validation', async ({ accountAPI }) => {
        const response = await accountAPI.getAccountDetails(userData.accountID);
    expect(response.status()).toBe(200);
    const body = await response.text();
    console.log(body);
    await expect(body).toContain(`<id>${userData.accountID}</id>`);
});

test('TC-12 Account Type Validation API', async ({ accountAPI }) => {
    const response = await accountAPI.getAccountDetails(userData.accountID);
    expect(response.status()).toBe(200);
    const body = await response.text();
    console.log(body);
    await expect(body).toContain('<type>');
    const validAccountTypes = ['CHECKING', 'SAVINGS'];
    const hasValidType = validAccountTypes.some(type => body.includes(type));
    expect(hasValidType).toBeTruthy();
});

test('TC-13 Account Balance Validation', async ({ accountAPI }) => {
    const response = await accountAPI.getAccountDetails(userData.accountID);
    expect(response.status()).toBe(200);
    const body = await response.text();
    console.log(body);
    await expect(body).toContain('<balance>');
    const balanceMatch = body.match(/<balance>(.*?)<\/balance>/);
    const balance = balanceMatch ? parseFloat(balanceMatch[1]) : null;
    console.log('Balance:', balance);
    expect(balance).not.toBeNull();
    expect(balance).toBeGreaterThanOrEqual(0);
});