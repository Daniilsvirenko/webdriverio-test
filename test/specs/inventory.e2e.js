const { expect } = require('@wdio/globals')
const LoginPage = require('../pageobjects/login.page')
const InventoryPage = require('../pageobjects/inventory.page')

describe('Inventory Tests', () => {
    beforeEach(async () => {
        await LoginPage.open()
        await LoginPage.login('standard_user', 'secret_sauce')
    })

    it('should logout successfully', async () => {
        await InventoryPage.logout()
        await expect(browser).toHaveUrl('https://www.saucedemo.com/')
    })

    it('should sort products by price (low to high)', async () => {
        await InventoryPage.selectSortingOption('lohi')
        const prices = await InventoryPage.getProductPrices()
        const sortedPrices = [...prices].sort((a, b) => a - b)
        expect(prices).toEqual(sortedPrices)
    })

    it('should sort products by price (high to low)', async () => {
        await InventoryPage.selectSortingOption('hilo')
        const prices = await InventoryPage.getProductPrices()
        const sortedPrices = [...prices].sort((a, b) => b - a)
        expect(prices).toEqual(sortedPrices)
    })

    it('should sort products by name (A to Z)', async () => {
        await InventoryPage.selectSortingOption('az')
        const names = await InventoryPage.getProductNames()
        const sortedNames = [...names].sort()
        expect(names).toEqual(sortedNames)
    })

    it('should sort products by name (Z to A)', async () => {
        await InventoryPage.selectSortingOption('za')
        const names = await InventoryPage.getProductNames()
        const sortedNames = [...names].sort().reverse()
        expect(names).toEqual(sortedNames)
    })

    it('should open Twitter link in new tab', async () => {
        const originalHandle = await browser.getWindowHandle()
        await InventoryPage.twitterLink.click()

        // Wait for new window to open
        await browser.waitUntil(async () => {
            const handles = await browser.getWindowHandles()
            return handles.length > 1
        }, { timeout: 5000, timeoutMsg: 'New tab did not open' })

        const handles = await browser.getWindowHandles()
        await browser.switchToWindow(handles[1])

        await browser.waitUntil(async () => {
            const url = await browser.getUrl()
            return url.includes('twitter.com') || url.includes('x.com')
        }, { timeout: 10000, timeoutMsg: 'Twitter page did not load' })

        // Close the new tab and switch back to original
        await browser.closeWindow()
        await browser.switchToWindow(originalHandle)
    })

    it('should open Facebook link in new tab', async () => {
        const originalHandle = await browser.getWindowHandle()
        await InventoryPage.facebookLink.click()

        // Wait for new window to open
        await browser.waitUntil(async () => {
            const handles = await browser.getWindowHandles()
            return handles.length > 1
        }, { timeout: 5000, timeoutMsg: 'New tab did not open' })

        const handles = await browser.getWindowHandles()
        await browser.switchToWindow(handles[1])

        await browser.waitUntil(async () => {
            const url = await browser.getUrl()
            return url.includes('facebook.com')
        }, { timeout: 10000, timeoutMsg: 'Facebook page did not load' })

        // Close the new tab and switch back to original
        await browser.closeWindow()
        await browser.switchToWindow(originalHandle)
    })

    it('should open LinkedIn link in new tab', async () => {
        const originalHandle = await browser.getWindowHandle()
        await InventoryPage.linkedinLink.click()

        // Wait for new window to open
        await browser.waitUntil(async () => {
            const handles = await browser.getWindowHandles()
            return handles.length > 1
        }, { timeout: 5000, timeoutMsg: 'New tab did not open' })

        const handles = await browser.getWindowHandles()
        await browser.switchToWindow(handles[1])

        await browser.waitUntil(async () => {
            const url = await browser.getUrl()
            return url.includes('linkedin.com')
        }, { timeout: 10000, timeoutMsg: 'LinkedIn page did not load' })

        // Close the new tab and switch back to original
        await browser.closeWindow()
        await browser.switchToWindow(originalHandle)
    })
})