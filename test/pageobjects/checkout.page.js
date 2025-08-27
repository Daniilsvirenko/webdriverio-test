const { $ } = require('@wdio/globals');
const Page = require('./page');

class CheckoutPage extends Page {
    get firstNameInput() { return $('#first-name'); }
    get lastNameInput() { return $('#last-name'); }
    get postalCodeInput() { return $('#postal-code'); }
    get continueButton() { return $('#continue'); }
    get cancelButton() { return $('#cancel'); }
    get errorMessage() { return $('h3[data-test="error"]'); }

    async fillForm(firstName, lastName, postalCode) {
        await this.firstNameInput.setValue(firstName);
        await this.lastNameInput.setValue(lastName);
        await this.postalCodeInput.setValue(postalCode);
    }

    async clickContinue() {
        await this.continueButton.click();
    }
}

module.exports = new CheckoutPage();