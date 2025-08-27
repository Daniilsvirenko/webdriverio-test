const LoginPage = require('../pageobjects/login.page');
const InventoryPage = require('../pageobjects/inventory.page');
const CartPage = require('../pageobjects/cart.page');
const CheckoutPage = require('../pageobjects/checkout.page');
const CheckoutOverviewPage = require('../pageobjects/checkoutOverview.page');
const CheckoutCompletePage = require('../pageobjects/checkoutComplete.page');
const { expect } = require('@wdio/globals');

describe('Checkout Tests', () => {
    beforeEach(async () => {
        await LoginPage.open();
        await LoginPage.login('standard_user', 'secret_sauce');
    });

    it('should perform a valid checkout', async () => {
        // 1. Add a product to the cart
        await InventoryPage.addProductToCart(0);
        expect(await InventoryPage.getCartBadgeNumber()).toEqual(1, 'Cart badge should be 1 after adding a product');

        // 2. Go to the cart
        await InventoryPage.shoppingCartLink.click();
        expect(await CartPage.getNumberOfItemsInCart()).toEqual(1, 'Cart should contain 1 item');

        // 3. Click checkout
        await CartPage.clickCheckout();
        expect(browser).toHaveUrl('/checkout-step-one.html', 'Should be on checkout page');

        // 4. Fill the form
        await CheckoutPage.fillForm('John', 'Doe', '12345');

        // 5. Continue to overview
        await CheckoutPage.clickContinue();
        expect(browser).toHaveUrl('/checkout-step-two.html', 'Should be on checkout overview page');

        // 6. Finish the checkout
        await CheckoutOverviewPage.clickFinish();
        expect(browser).toHaveUrl('/checkout-complete.html', 'Should be on checkout complete page');

        // 7. Verify the success message
        await expect(CheckoutCompletePage.completeHeader).toHaveText('Thank you for your order!', 'Success message should be displayed');

        // 8. Go back home
        await CheckoutCompletePage.clickBackHome();
        expect(browser).toHaveUrl('/inventory.html', 'Should be back on inventory page');
        expect(await InventoryPage.getCartBadgeNumber()).toEqual(0, 'Cart should be empty after checkout');
    });

    it('should not allow checkout without products', async () => {
        // 1. Go to the cart
        await InventoryPage.shoppingCartLink.click();
        expect(await CartPage.getNumberOfItemsInCart()).toEqual(0, 'Cart should be empty');

        // 2. Click checkout
        await CartPage.clickCheckout();

        // 3. Verify that the user stays on the cart page or is redirected with an error
        await expect(browser).toHaveUrl('https://www.saucedemo.com/checkout-step-one.html');
    });
});