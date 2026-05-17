import { APIRequestContext } from '@playwright/test';
export class APIClient {
    constructor(private request: APIRequestContext) {}
   async getAccountDetails(accountId: string) {
        return await this.request.get(
            `https://parabank.parasoft.com/parabank/services/bank/accounts/${accountId}`
        );
    }
}