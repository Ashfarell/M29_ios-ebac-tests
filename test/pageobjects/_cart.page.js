class CartPage {

  get btnCarrinho() { return $('~Cart'); }
  get btnCheckout() { return $('~Checkout'); }

  async abrirCarrinho() {
    await this.btnCarrinho.click();
  }

  async irParaCheckout() {
    await this.btnCheckout.click();
  }
}

export default new CartPage();