class ProductPage {

    get firstProduct() {
        return $('~product-1') // ajustar
    }

    get addToCartBtn() {
        return $('~add-to-cart') // ajustar
    }

    async addFirstProductToCart() {
        await this.firstProduct.waitForDisplayed({ timeout: 10000 })
        await this.firstProduct.click()

        await this.addToCartBtn.click()
    }
}

export default new ProductPage()