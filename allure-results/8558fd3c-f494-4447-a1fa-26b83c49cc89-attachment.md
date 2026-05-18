# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: API\accountApi.spec.ts >> TC-12 Account Type Validation API
- Location: tests\API\accountApi.spec.ts:40:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 200
Received: 429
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
  24 |     expect(response.status()).toBe(200);
  25 |     const body = await response.json();
  26 |     console.log(body);
  27 |     expect(body.id).toBe(Number(userData.accountID));
  28 |     expect(body.balance).not.toBeNull();
  29 |     expect(body.type).toBeTruthy();
  30 | });
  31 | 
  32 | test('TC-11 Account ID Validation', async ({ accountAPI }) => {
  33 |     const response = await accountAPI.getAccountDetails(userData.accountID);
  34 |     expect(response.status()).toBe(200);
  35 |     const body = await response.json();
  36 |     console.log(body);
  37 |     expect(body.id).toBe(Number(userData.accountID));
  38 | });
  39 | 
  40 | test('TC-12 Account Type Validation API', async ({ accountAPI }) => {
  41 |     const response = await accountAPI.getAccountDetails(userData.accountID);
> 42 |     expect(response.status()).toBe(200);
     |                               ^ Error: expect(received).toBe(expected) // Object.is equality
  43 |     const body = await response.json();
  44 |     console.log(body);
  45 |     expect(body.type).toBeTruthy();
  46 | });
  47 | 
  48 | test('TC-13 Account Balance Validation', async ({ accountAPI }) => {
  49 |     const response = await accountAPI.getAccountDetails(userData.accountID);
  50 |     expect(response.status()).toBe(200);
  51 |     const body = await response.json();
  52 |     console.log(body);
  53 |     const balance = body.balance;
  54 |     console.log('Balance:', balance);
  55 |     expect(balance).not.toBeNull();
  56 |     expect(balance).toBeGreaterThanOrEqual(0);
  57 | });
```