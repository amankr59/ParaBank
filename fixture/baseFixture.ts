import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { RegisterPage } from '../pages/RegisterPage';
import { OpenAccountPage } from '../pages/OpenAccountPage';
import { AccountAPI } from '../api/AccountAPI';
type MyFixtures = {
    loginPage: LoginPage;
    registerPage: RegisterPage;
    openAccountPage: OpenAccountPage;
    accountAPI: AccountAPI;
};

export const test = base.extend<MyFixtures>({
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    registerPage: async ({ page }, use) => {
        await use(new RegisterPage(page));
    },
    openAccountPage: async ({ page }, use) => {
        await use(new OpenAccountPage(page));
    },
//  accountAPI: async ({ page }, use) => {
//     await use(new AccountAPI(page));
// },
accountAPI: async ({ request }, use) => {

    const accountAPI = new AccountAPI(request);

    await accountAPI.login();

    await use(accountAPI);
},
});
export { expect } from '@playwright/test';