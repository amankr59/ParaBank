# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: API\accountApi.spec.ts >> TC-10 API Response Data Check
- Location: tests\API\accountApi.spec.ts:22:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 200
Received: 401
```

# Test source

```ts
  1  | import { test, expect } from '../../fixture/baseFixture';
  2  | import userData from '../../test_data/userData.json';
  3  | 
  4  | test('TC-08 Get Accounts API', async ({ accountAPI }) => {
  5  |     const response =await accountAPI.getAccountDetails(userData.accountID);
  6  |     expect(response.status()).toBe(200);
  7  | 
  8  |     const responseBody =await response.json();
  9  |     console.log(responseBody);
  10 |     expect(responseBody.id).toBe(Number(userData.accountID));
  11 | });
  12 | test('TC-09 New Account in API', async ({ accountAPI }) => {
  13 |     const response = await accountAPI.getAccountDetails(userData.accountID);
  14 |     expect(response.status()).toBe(200);
  15 |     const body = await response.json();
  16 |     console.log(body);
  17 |     expect(body.id).toBe(Number(userData.accountID));
  18 |     expect(body.balance).not.toBeNull();
  19 |     expect(body.type).toBeTruthy();
  20 | });
  21 | 
  22 | test('TC-10 API Response Data Check', async ({ accountAPI }) => {
  23 |     const response = await accountAPI.getAccountDetails(userData.accountID);
> 24 |     expect(response.status()).toBe(200);
     |                               ^ Error: expect(received).toBe(expected) // Object.is equality
  25 |     const body = await response.json();
  26 |     console.log(body);
  27 |     expect(body.balance).not.toBeNull();
  28 |     expect(body.type).toBeTruthy();
  29 |     expect(typeof body.balance).toBe('number');
  30 |     expect(typeof body.type).toBe('string');
  31 | });
  32 | 
  33 | test('TC-11 Account ID Validation', async ({ accountAPI }) => {
  34 |     const response = await accountAPI.getAccountDetails(userData.accountID);
  35 |     expect(response.status()).toBe(200);
  36 |     const body = await response.json();
  37 |     console.log(body);
  38 |     expect(body.id).toBe(Number(userData.accountID));
  39 | });
  40 | 
  41 | test('TC-12 Account Type Validation API', async ({ accountAPI }) => {
  42 |     const response = await accountAPI.getAccountDetails(userData.accountID);
  43 |     expect(response.status()).toBe(200);
  44 |     const body = await response.json();
  45 |     console.log(body);
  46 |     expect(body.type).toBeTruthy();
  47 | });
  48 | 
  49 | test('TC-13 Account Balance Validation', async ({ accountAPI }) => {
  50 |     const response = await accountAPI.getAccountDetails(userData.accountID);
  51 |     expect(response.status()).toBe(200);
  52 |     const body = await response.json();
  53 |     console.log(body);
  54 |     const balance = body.balance;
  55 |     console.log('Balance:', balance);
  56 |     expect(balance).not.toBeNull();
  57 |     expect(balance).toBeGreaterThanOrEqual(0);
  58 | });
```