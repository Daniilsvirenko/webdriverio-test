const LoginPage = require('../pageobjects/login.page');
const InventoryPage = require('../pageobjects/inventory.page');
const CartPage = require('../pageobjects/cart.page');
const { expect } = require('@wdio/globals');

describe('Cart Tests', () => {
    beforeEach(async () => {
        await LoginPage.open();
        await LoginPage.login('standard_user', 'secret_sauce');
    });

    it('should save the cart after logout', async () => {
        await InventoryPage.addProductToCart(0);
        const cartBadgeNumber = await InventoryPage.getCartBadgeNumber();
        expect(cartBadgeNumber).toEqual(1);

        await InventoryPage.logout();

        await LoginPage.open();
        await LoginPage.login('standard_user', 'secret_sauce');

        await InventoryPage.shoppingCartLink.click();
        const numberOfItemsInCart = await CartPage.getNumberOfItemsInCart();
        expect(numberOfItemsInCart).toEqual(1);
    });
});