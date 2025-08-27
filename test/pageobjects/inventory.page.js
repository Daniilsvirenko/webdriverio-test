const { $$, $ } = require('@wdio/globals');
const Page = require('./page');

class InventoryPage extends Page {
    get inventoryItems() { return $$('.inventory_item'); }
    get addToCartButtons() { return $$('.inventory_item button'); }
    get shoppingCartLink() { return $('.shopping_cart_link'); }
    get shoppingCartBadge() { return $('.shopping_cart_badge'); }
    get burgerButton() { return $('#react-burger-menu-btn'); }
    get logoutLink() { return($('#logout_sidebar_link')); }
    get productSortContainer() { return $('.product_sort_container'); }
    get twitterLink() { return $('a[href*="twitter"]'); }
    get facebookLink() { return $('a[href*="facebook"]'); }
    get linkedinLink() { return $('a[href*="linkedin"]'); }
    get productNames() { return $$('.inventory_item_name'); }
    get productPrices() { return $$('.inventory_item_price'); }
    get sortDropdown() { return $('.product_sort_container'); }
    get burgerMenu() { return $('#react-burger-menu-btn'); }
    get logoutLink() { return $('#logout_sidebar_link'); }

    async addProductToCart(index) {
        await this.addToCartButtons[index].click();
    }

    async getCartBadgeNumber() {
        if (await this.shoppingCartBadge.isExisting()) {
            return parseInt(await this.shoppingCartBadge.getText(), 10);
        }
        return 0;
    }

    async logout() {
        await this.burgerButton.click();
        await this.logoutLink.waitForClickable();
        await this.logoutLink.click();
    }

    async selectSortingOption(option) {
        const dropdown = await $('.product_sort_container');
        // Using selectByAttribute instead of selectByValue
        await dropdown.selectByAttribute('value', option);
        // Add a small pause to let the sorting complete
        await browser.pause(500);
    }

    async waitForPageToLoad() {
        await browser.waitUntil(
            async () => (await browser.getUrl()).includes('/inventory.html'),
            {
                timeout: 5000,
                timeoutMsg: 'Inventory page did not load within 5 seconds'
            }
        );
    }

    async getProductNames() {
        const elements = await $$('.inventory_item_name');
        const names = [];
        for (const element of elements) {
            names.push(await element.getText());
        }
        return names;
    }

    async getProductPrices() {
        const elements = await $$('.inventory_item_price');
        const prices = [];
        for (const element of elements) {
            const priceText = await element.getText();
            prices.push(parseFloat(priceText.replace('$', '')));
        }
        return prices;
    }
}

module.exports = new InventoryPage();