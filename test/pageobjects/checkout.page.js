class CheckoutPage {

  get inputEndereco() { return $('~address'); }
  get btnContinuar() { return $('~Continue'); }
  get btnFinalizar() { return $('~Place Order'); }

  async preencherEndereco() {
    await this.inputEndereco.setValue('Rua Teste 123');
  }

  async continuar() {
    await this.btnContinuar.click();
  }

  async finalizarCompra() {
    await this.btnFinalizar.click();
  }
}

export default new CheckoutPage();