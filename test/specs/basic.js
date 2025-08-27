const assert = require('assert');

describe('My Test Suite', () => {
    it('should perform a basic test', async () => { // Make the test function async
        await browser.url('https://webdriver.io'); // Await the url command
        const title = await browser.getTitle(); // Await the getTitle() call
        assert.strictEqual(title, 'WebdriverIO · Next-gen browser and mobile automation test framework for Node.js | WebdriverIO');
    });
});