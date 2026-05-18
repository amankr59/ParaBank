import { test, expect } from '../../fixture/baseFixture';
import userData from '../../test_data/userData.json';

test('TC-08 Get Accounts API', async ({ accountAPI }) => {
    const response =await accountAPI.getAccountDetails(userData.accountID);
    expect(response.status()).toBe(200);

});
test('TC-09 Id field exist in API', async ({ accountAPI }) => {
    const response = await accountAPI.getAccountDetails(userData.accountID);
    expect(response.status()).toBe(200);
    const body = await response.json();
    console.log(body);  
    expect(body.id).toBeDefined();
});

test('TC-10 API Response Data Type Check', async ({ accountAPI }) => {
    const response = await accountAPI.getAccountDetails(userData.accountID);
    expect(response.status()).toBe(200);
    const body = await response.json();
    console.log(body);
    expect(typeof body.balance).toBe('number');
    expect(typeof body.type).toBe('string');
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
    expect(['SAVINGS', 'CHECKING']).toContain(body.type);
});

test('TC-13 Account Balance Validation', async ({ accountAPI }) => {
    const response = await accountAPI.getAccountDetails(userData.accountID);
    expect(response.status()).toBe(200);
    const body = await response.json();
    console.log(body);
    const balance = body.balance;
    console.log('Balance:', balance);
    expect(balance).toBeGreaterThanOrEqual(0);
});