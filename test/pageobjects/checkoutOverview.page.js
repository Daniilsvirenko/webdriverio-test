const { $ } = require('@wdio/globals');
const Page = require('./page');

class CheckoutOverviewPage extends Page {
    get finishButton() { return $('#finish'); }
    get cancelButton() { return $('#cancel'); }
    get summaryInfo() { return $('.summary_info'); }

    async clickFinish() {
        await this.finishButton.click();
    }
}

module.exports = new CheckoutOverviewPage();