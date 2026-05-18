# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Hybrid\UiandApiMatch.spec.ts >> TC-14 UI and API Account Match
- Location: tests\Hybrid\UiandApiMatch.spec.ts:4:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 200
Received: 429
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - link:
        - /url: admin.htm
        - img [ref=e4] [cursor=pointer]
      - link "ParaBank":
        - /url: index.htm
        - img "ParaBank" [ref=e5] [cursor=pointer]
      - paragraph [ref=e6]: Experience the difference
    - generic [ref=e7]:
      - list [ref=e8]:
        - listitem [ref=e9]: Solutions
        - listitem [ref=e10]:
          - link "About Us" [ref=e11] [cursor=pointer]:
            - /url: about.htm
        - listitem [ref=e12]:
          - link "Services" [ref=e13] [cursor=pointer]:
            - /url: services.htm
        - listitem [ref=e14]:
          - link "Products" [ref=e15] [cursor=pointer]:
            - /url: http://www.parasoft.com/jsp/products.jsp
        - listitem [ref=e16]:
          - link "Locations" [ref=e17] [cursor=pointer]:
            - /url: http://www.parasoft.com/jsp/pr/contacts.jsp
        - listitem [ref=e18]:
          - link "Admin Page" [ref=e19] [cursor=pointer]:
            - /url: admin.htm
      - list [ref=e20]:
        - listitem [ref=e21]:
          - link "home" [ref=e22] [cursor=pointer]:
            - /url: index.htm
        - listitem [ref=e23]:
          - link "about" [ref=e24] [cursor=pointer]:
            - /url: about.htm
        - listitem [ref=e25]:
          - link "contact" [ref=e26] [cursor=pointer]:
            - /url: contact.htm
    - generic [ref=e27]:
      - generic [ref=e28]:
        - paragraph [ref=e29]: Welcome John Smith
        - heading "Account Services" [level=2] [ref=e30]
        - list [ref=e31]:
          - listitem [ref=e32]:
            - link "Open New Account" [ref=e33] [cursor=pointer]:
              - /url: openaccount.htm
          - listitem [ref=e34]:
            - link "Accounts Overview" [ref=e35] [cursor=pointer]:
              - /url: overview.htm
          - listitem [ref=e36]:
            - link "Transfer Funds" [ref=e37] [cursor=pointer]:
              - /url: transfer.htm
          - listitem [ref=e38]:
            - link "Bill Pay" [ref=e39] [cursor=pointer]:
              - /url: billpay.htm
          - listitem [ref=e40]:
            - link "Find Transactions" [ref=e41] [cursor=pointer]:
              - /url: findtrans.htm
          - listitem [ref=e42]:
            - link "Update Contact Info" [ref=e43] [cursor=pointer]:
              - /url: updateprofile.htm
          - listitem [ref=e44]:
            - link "Request Loan" [ref=e45] [cursor=pointer]:
              - /url: requestloan.htm
          - listitem [ref=e46]:
            - link "Log Out" [ref=e47] [cursor=pointer]:
              - /url: logout.htm
      - generic [ref=e50]:
        - heading "Account Opened!" [level=1] [ref=e51]
        - paragraph [ref=e52]: Congratulations, your account is now open.
        - paragraph [ref=e53]:
          - text: "Your new account number:"
          - link "26442" [ref=e54] [cursor=pointer]:
            - /url: activity.htm?id=26442
  - generic [ref=e56]:
    - list [ref=e57]:
      - listitem [ref=e58]:
        - link "Home" [ref=e59] [cursor=pointer]:
          - /url: index.htm
        - text: "|"
      - listitem [ref=e60]:
        - link "About Us" [ref=e61] [cursor=pointer]:
          - /url: about.htm
        - text: "|"
      - listitem [ref=e62]:
        - link "Services" [ref=e63] [cursor=pointer]:
          - /url: services.htm
        - text: "|"
      - listitem [ref=e64]:
        - link "Products" [ref=e65] [cursor=pointer]:
          - /url: http://www.parasoft.com/jsp/products.jsp
        - text: "|"
      - listitem [ref=e66]:
        - link "Locations" [ref=e67] [cursor=pointer]:
          - /url: http://www.parasoft.com/jsp/pr/contacts.jsp
        - text: "|"
      - listitem [ref=e68]:
        - link "Forum" [ref=e69] [cursor=pointer]:
          - /url: http://forums.parasoft.com/
        - text: "|"
      - listitem [ref=e70]:
        - link "Site Map" [ref=e71] [cursor=pointer]:
          - /url: sitemap.htm
        - text: "|"
      - listitem [ref=e72]:
        - link "Contact Us" [ref=e73] [cursor=pointer]:
          - /url: contact.htm
    - paragraph [ref=e74]: © Parasoft. All rights reserved.
    - list [ref=e75]:
      - listitem [ref=e76]: "Visit us at:"
      - listitem [ref=e77]:
        - link "www.parasoft.com" [ref=e78] [cursor=pointer]:
          - /url: http://www.parasoft.com/
```

# Test source

```ts
  1  | import { test, expect } from '../../fixture/baseFixture';
  2  | import userData from '../../test_data/userData.json';
  3  | 
  4  | test('TC-14 UI and API Account Match', async ({loginPage,openAccountPage,accountAPI,page}) => {
  5  |     await loginPage.goto();
  6  |     await loginPage.login('john', 'demo');
  7  |     await openAccountPage.openAccountPage();
  8  |     await openAccountPage.createSavingsAccount();
  9  |     await expect(page.locator('#openAccountResult')).toContainText('Account Opened!');
  10 |     const response = await accountAPI.getAccountDetails('13677');
> 11 |     expect(response.status()).toBe(200);
     |                               ^ Error: expect(received).toBe(expected) // Object.is equality
  12 |     const responseBody = await response.json();
  13 |     console.log(responseBody);
  14 |     expect(responseBody.id).toBe(13677);
  15 |     expect(responseBody.type).toBeTruthy();
  16 |     expect(responseBody.balance).toBeGreaterThanOrEqual(0);
  17 | });
  18 | 
  19 | test('TC-15 Instant API Validation', async ({loginPage,openAccountPage,accountAPI,page}) => {
  20 |     await loginPage.goto();
  21 |     await loginPage.login('john', 'demo');
  22 |     await openAccountPage.openAccountPage();
  23 |     await openAccountPage.createSavingsAccount();
  24 |     await expect(page.locator('#openAccountResult')).toContainText('Account Opened!');
  25 |     const response = await accountAPI.getAccountDetails('13344');
  26 |     expect(response.status()).toBe(200);
  27 |     const responseBody = await response.json();
  28 |     console.log(responseBody);
  29 |     expect(responseBody.id).toBe(13344);
  30 | });
  31 | 
  32 | test('TC-16 Multiple Account Validation', async ({loginPage,openAccountPage,accountAPI,page}) => {
  33 |     await loginPage.goto();
  34 |     await loginPage.login('john', 'demo');
  35 |     await openAccountPage.openAccountPage();
  36 |     await openAccountPage.createSavingsAccount();
  37 |     await expect(page.locator('#openAccountResult')).toContainText('Account Opened!');
  38 |     await openAccountPage.openAccountPage();
  39 |     await openAccountPage.createCheckingAccount();
  40 |     await expect(page.locator('#openAccountResult')).toContainText('Account Opened!');
  41 | 
  42 |     const response = await accountAPI.getAccountDetails('13677');
  43 |     expect(response.status()).toBe(200);
  44 |     const responseBody = await response.json();
  45 |     console.log(responseBody);
  46 |     expect(responseBody.id).toBe(13677);
  47 |     expect(responseBody.type).toBeTruthy();
  48 |     expect(responseBody.balance).toBeGreaterThanOrEqual(0);
  49 | });
```