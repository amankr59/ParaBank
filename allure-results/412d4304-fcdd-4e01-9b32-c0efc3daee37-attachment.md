# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: UI\register.spec.ts >> TC-07 Duplicate Registration and Checking
- Location: tests\UI\register.spec.ts:39:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('text=Register')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - banner [ref=e4]:
    - heading "Error 1015" [level=1] [ref=e5]
    - generic [ref=e6]: "Ray ID: 9fdb793ba80b0e67 •"
    - generic [ref=e7]: 2026-05-18 14:15:22 UTC
    - heading "You are being rate limited" [level=2] [ref=e8]
  - generic [ref=e10]:
    - heading "What happened?" [level=2] [ref=e11]
    - paragraph [ref=e12]: The owner of this website (parabank.parasoft.com) has banned you temporarily from accessing this website.
    - paragraph [ref=e13]:
      - text: Please see
      - link "https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-1xxx-errors/error-1015/" [ref=e14] [cursor=pointer]:
        - /url: https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-1xxx-errors/error-1015/
      - text: for more details.
  - generic [ref=e16]:
    - text: Was this page helpful?
    - button "Yes" [ref=e17] [cursor=pointer]
    - button "No" [ref=e18] [cursor=pointer]
  - paragraph [ref=e20]:
    - generic [ref=e21]:
      - text: "Cloudflare Ray ID:"
      - strong [ref=e22]: 9fdb793ba80b0e67
    - text: •
    - generic [ref=e23]:
      - text: "Your IP:"
      - button "Click to reveal" [ref=e24] [cursor=pointer]
      - text: •
    - generic [ref=e25]:
      - text: Performance & security by
      - link "Cloudflare" [ref=e26] [cursor=pointer]:
        - /url: https://www.cloudflare.com/5xx-error-landing
```

# Test source

```ts
  1  | import { Page } from '@playwright/test';
  2  | import userData from '../test_data/userData.json';
  3  | 
  4  | export class RegisterPage {
  5  |     constructor(private page: Page) {}
  6  |     async openRegisterPage() {
> 7  |         await this.page.locator('text=Register').click();
     |                                                  ^ Error: locator.click: Test timeout of 30000ms exceeded.
  8  |     }
  9  |     async registerUser(username: string) {
  10 |     await this.page.locator('#customer\\.firstName').fill(userData.firstName);
  11 |     await this.page.locator('#customer\\.lastName').fill(userData.lastName);
  12 |     await this.page.locator('#customer\\.address\\.street').fill(userData.address);
  13 |     await this.page.locator('#customer\\.address\\.city').fill(userData.city);
  14 |     await this.page.locator('#customer\\.address\\.state').fill(userData.state);
  15 |     await this.page.locator('#customer\\.address\\.zipCode').fill(userData.zipCode);
  16 |     await this.page.locator('#customer\\.phoneNumber').fill(userData.phone);
  17 |     await this.page.locator('#customer\\.ssn').fill(userData.ssn);
  18 |     await this.page.locator('#customer\\.username').fill(username);
  19 |     await this.page.locator('#customer\\.password').fill(userData.password);
  20 | await this.page.locator('#repeatedPassword').fill(userData.password);
  21 | await this.page.locator('input[value="Register"]').click();
  22 |     }
  23 |     async registerWithMissingFields(username: string) {
  24 |     await this.page.locator('#customer\\.firstName').fill('Aman');
  25 |     await this.page.locator('#customer\\.username').fill(username);
  26 |     await this.page.locator('#customer\\.password').fill('Test@123');
  27 |     await this.page.locator('#repeatedPassword').fill('Test@123');
  28 |     await this.page.locator('input[value="Register"]').click();
  29 | }
  30 | }
```