import { test, expect } from '../../fixture/baseFixture';
import { generateUsername } from '../../utils/randomGenerators';

test('TC-04 Register New User', async ({ loginPage, registerPage, page }) => {
    const username = generateUsername();

    await loginPage.goto();
    await registerPage.openRegisterPage();
    await registerPage.registerUser(username);

    await expect(page.locator('h1.title'))
        .toContainText('Welcome');
});

test('TC-05 Mandatory Field Validation', async ({ loginPage, registerPage, page }) => {
    const username = generateUsername();

    await loginPage.goto();
    await registerPage.openRegisterPage();
    await registerPage.registerWithMissingFields(username);

    await expect(page.locator('text=Last name is required'))
        .toBeVisible();

    await expect(page.locator('text=Social Security Number is required'))
        .toBeVisible();
});

test('TC-06 Duplicate Registration + Savings', async ({
    loginPage,
    registerPage,
    openAccountPage,
    page
}) => {
    const username = 'john';

    await loginPage.goto();
    await registerPage.openRegisterPage();
    await registerPage.registerUser(username);

    await expect(page.locator('text=This username already exists.'))
        .toBeVisible();

    await loginPage.goto();
    await loginPage.login('john', 'demo');

    await openAccountPage.openAccountPage();
    await openAccountPage.createSavingsAccount();

    await expect(page.locator('#openAccountResult'))
        .toContainText('Account Opened!');
});

test('TC-07 Duplicate Registration and Checking', async ({
    loginPage,
    registerPage,
    openAccountPage,
    page
}) => {
    const username = 'john';

    await loginPage.goto();
    await registerPage.openRegisterPage();
    await registerPage.registerUser(username);

    await expect(page.locator('text=This username already exists.'))
        .toBeVisible();

    await loginPage.goto();
    await loginPage.login('john', 'demo');

    await openAccountPage.openAccountPage();
    await openAccountPage.createCheckingAccount();

    await expect(page.locator('#openAccountResult'))
        .toContainText('Account Opened!');
});