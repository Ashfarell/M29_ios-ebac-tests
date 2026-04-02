class ProductPage {

  get btnAddCarrinho() { return $('~Add To Cart'); }

  async adicionarAoCarrinho() {
    await this.btnAddCarrinho.click();
  }
}

export default new ProductPage();