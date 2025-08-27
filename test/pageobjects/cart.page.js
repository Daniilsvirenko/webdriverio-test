const { $$ , $} = require('@wdio/globals');
const Page = require('./page');

class CartPage extends Page {
    get cartItems() { return $$('.cart_item'); }
    get checkoutButton() { return $('#checkout'); }
    get continueShopping() { return $('#continue-shopping'); }

    async getNumberOfItemsInCart() {
        return await this.cartItems.length;
    }

    async clickCheckout() {
        await this.checkoutButton.click();
    }
}

module.exports = new CartPage();