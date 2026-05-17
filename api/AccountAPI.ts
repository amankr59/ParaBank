import { Page } from '@playwright/test';
export class AccountAPI {
    constructor(private page: Page) {}
    async getAccountDetails(accountId: string) {
        return await this.page.request.get(
            `https://parabank.parasoft.com/parabank/services_proxy/bank/accounts/${accountId}`
        );
    }
}