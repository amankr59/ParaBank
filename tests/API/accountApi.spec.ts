import { test, expect } from '../../fixture/baseFixture';
import userData from '../../test_data/userData.json';

test('TC-08 Get Accounts API', async ({ accountAPI }) => {
    const response =await accountAPI.getAccountDetails(userData.accountID);
    expect(response.status()).toBe(200);

    const responseBody =await response.json();
    console.log(responseBody);
    expect(responseBody.id).toBe(Number(userData.accountID));
});
test('TC-09 New Account in API', async ({ accountAPI }) => {
    const response = await accountAPI.getAccountDetails(userData.accountID);
    expect(response.status()).toBe(200);
    const body = await response.json();
    console.log(body);
    expect(body.id).toBe(Number(userData.accountID));
    expect(body.balance).not.toBeNull();
    expect(body.type).toBeTruthy();
});

test('TC-10 API Response Data Check', async ({ accountAPI }) => {
    const response = await accountAPI.getAccountDetails(userData.accountID);
    expect(response.status()).toBe(200);
    const body = await response.json();
    console.log(body);
    expect(body.id).toBe(Number(userData.accountID));
    expect(body.balance).not.toBeNull();
    expect(body.type).toBeTruthy();
});

test('TC-11 Account ID Validation', async ({ accountAPI }) => {
    const response = await accountAPI.getAccountDetails(userData.accountID);
    expect(response.status()).toBe(200);
    const body = await response.json();
    console.log(body);
    expect(body.id).toBe(Number(userData.accountID));
});

test('TC-12 Account Type Validation API', async ({ accountAPI }) => {
    const response = await accountAPI.getAccountDetails(userData.accountID);
    expect(response.status()).toBe(200);
    const body = await response.json();
    console.log(body);
    expect(body.type).toBeTruthy();
});

test('TC-13 Account Balance Validation', async ({ accountAPI }) => {
    const response = await accountAPI.getAccountDetails(userData.accountID);
    expect(response.status()).toBe(200);
    const body = await response.json();
    console.log(body);
    const balance = body.balance;
    console.log('Balance:', balance);
    expect(balance).not.toBeNull();
    expect(balance).toBeGreaterThanOrEqual(0);
});