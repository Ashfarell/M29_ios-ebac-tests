class CheckoutPage {

    get cartBtn() {
        return $('~cart') // ajustar
    }

    get checkoutBtn() {
        return $('~checkout') // ajustar
    }

    async goToCheckout() {
        await this.cartBtn.waitForDisplayed({ timeout: 10000 })
        await this.cartBtn.click()

        await this.checkoutBtn.click()
    }
}

export default new CheckoutPage()