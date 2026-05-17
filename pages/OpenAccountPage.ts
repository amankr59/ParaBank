import { Page , expect } from '@playwright/test';

export class OpenAccountPage {
    constructor(private page: Page) {}
async openAccountPage() {
    await this.page.locator('a[href="openaccount.htm"]').click();
}
    async createSavingsAccount() {
        await this.page.locator('#type').selectOption('1');
        await this.page.locator('input[value="Open New Account"]').click();
    }
async getAccountId() {
    await this.page.waitForSelector('#newAccountId',{ state: 'attached' }
    );
    const accountId = await this.page.locator('#newAccountId').innerText();
    console.log('Fetched Account ID:', accountId);
    return accountId.trim();}
    async createCheckingAccount() {
    await this.page.locator('#type').selectOption('0');
            await this.page.locator('input[value="Open New Account"]').click();
}
}