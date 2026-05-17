// import { Page } from '@playwright/test';
// export class AccountAPI {
//     constructor(private page: Page) {}
//     async getAccountDetails(accountId: string) {
//         return await this.page.request.get(
//             `https://parabank.parasoft.com/parabank/services_proxy/bank/accounts/${accountId}`
//         );
//     }
// }

import { APIRequestContext } from '@playwright/test';

export class AccountAPI {

    constructor(
        private request: APIRequestContext
    ) {}

    async login() {

        return await this.request.post(

            'https://parabank.parasoft.com/parabank/login.htm',

            {
                form: {
                    username: 'john',
                    password: 'demo'
                }
            }
        );
    }

    async getAccountDetails(accountId: string) {

        return await this.request.get(

            `https://parabank.parasoft.com/parabank/services_proxy/bank/accounts/${accountId}`

        );
    }
}