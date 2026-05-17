import { Page } from '@playwright/test';
import userData from '../test_data/userData.json';

export class RegisterPage {
    constructor(private page: Page) {}
    async openRegisterPage() {
        await this.page.locator('text=Register').click();
    }
    async registerUser(username: string) {
    await this.page.locator('#customer\\.firstName').fill(userData.firstName);
    await this.page.locator('#customer\\.lastName').fill(userData.lastName);
    await this.page.locator('#customer\\.address\\.street').fill(userData.address);
    await this.page.locator('#customer\\.address\\.city').fill(userData.city);
    await this.page.locator('#customer\\.address\\.state').fill(userData.state);
    await this.page.locator('#customer\\.address\\.zipCode').fill(userData.zipCode);
    await this.page.locator('#customer\\.phoneNumber').fill(userData.phone);
    await this.page.locator('#customer\\.ssn').fill(userData.ssn);
    await this.page.locator('#customer\\.username').fill(username);
    await this.page.locator('#customer\\.password').fill(userData.password);
await this.page.locator('#repeatedPassword').fill(userData.password);
await this.page.locator('input[value="Register"]').click();
    }
    async registerWithMissingFields(username: string) {
    await this.page.locator('#customer\\.firstName').fill('Aman');
    await this.page.locator('#customer\\.username').fill(username);
    await this.page.locator('#customer\\.password').fill('Test@123');
    await this.page.locator('#repeatedPassword').fill('Test@123');
    await this.page.locator('input[value="Register"]').click();
}
}