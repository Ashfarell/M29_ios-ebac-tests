class LoginPage {

  get inputEmail() { return $('~email'); }
  get inputSenha() { return $('~password'); }
  get btnLogin() { return $('~login'); }

  async login(email, senha) {
    await this.inputEmail.setValue(email);
    await this.inputSenha.setValue(senha);
    await this.btnLogin.click();
  }
}

export default new LoginPage();