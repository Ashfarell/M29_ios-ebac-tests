class BrowsePage {

  get menuBrowse() { return $('~Browse'); }
  get primeiroProduto() { return $('(//XCUIElementTypeCell)[1]'); }

  async acessarBrowse() {
    await this.menuBrowse.click();
  }

  async selecionarProduto() {
    await this.primeiroProduto.click();
  }
}

export default new BrowsePage();