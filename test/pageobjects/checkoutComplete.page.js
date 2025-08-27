const { $ } = require('@wdio/globals');
const Page = require('./page');

class CheckoutCompletePage extends Page {
    get completeHeader() { return $('.complete-header'); }
    get backHomeButton() { return $('#back-to-products'); }

    async clickBackHome() {
        await this.backHomeButton.click();
    }
}

module.exports = new CheckoutCompletePage();