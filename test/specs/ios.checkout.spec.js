import loginPage from '../pageobjects/login.page.js';
import browsePage from '../pageobjects/browse.page.js';
import productPage from '../pageobjects/product.page.js';
import cartPage from '../pageobjects/cart.page.js';
import checkoutPage from '../pageobjects/checkout.page.js';

describe('Fluxo completo iOS - EBAC Store', () => {

  it('Deve realizar o fluxo completo de compra', async () => {

    await loginPage.login('teste@teste.com', '123456');

    await browsePage.acessarBrowse();
    await $('~Browse').waitForDisplayed();
    await browsePage.selecionarProduto();

    await productPage.adicionarAoCarrinho();

    await cartPage.abrirCarrinho();
    await cartPage.irParaCheckout();

    await checkoutPage.preencherEndereco();
    await checkoutPage.continuar();
    await checkoutPage.finalizarCompra();

  });
});