const LoginPage = require('../pageobjects/login.page');
const InventoryPage = require('../pageobjects/inventory.page');
const { expect } = require('@wdio/globals');

describe('Login Tests', () => {
    it('should login with valid credentials', async () => {
        await LoginPage.open();
        await LoginPage.login('standard_user', 'secret_sauce');
        await expect(browser).toHaveUrl('https://www.saucedemo.com/inventory.html');
    });

    it('should display error message with invalid password', async () => {
        await LoginPage.open();
        await LoginPage.login('standard_user', 'wrong_password');
        await expect(LoginPage.errorMessage).toBeExisting();
        await expect(LoginPage.errorMessage).toHaveText('Epic sadface: Username and password do not match any user in this service');
    });

    it('should display error message with invalid username', async () => {
        await LoginPage.open();
        await LoginPage.login('wrong_user', 'secret_sauce');
        await expect(LoginPage.errorMessage).toBeExisting();
        await expect(LoginPage.errorMessage).toHaveText('Epic sadface: Username and password do not match any user in this service');
    });
});