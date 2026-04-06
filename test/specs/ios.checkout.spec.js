import LoginPage from '../pageobjects/login.page.js'
import ProductPage from '../pageobjects/product.page.js'
import CheckoutPage from '../pageobjects/checkout.page.js'

describe('Fluxo completo iOS - EBAC Store', () => {

    it('Deve realizar o fluxo completo de compra', async () => {

        // LOGIN
        await LoginPage.login('teste@teste.com', '123456')

        // PRODUTO
        await ProductPage.addFirstProductToCart()

        // CHECKOUT
        await CheckoutPage.goToCheckout()

        // pausa pra visualizar (opcional)
        await browser.pause(5000)
    })
})