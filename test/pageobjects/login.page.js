class LoginPage {
    get email() {
        return $('~email') // substituir pelo valor correto do Inspector
    }

    get password() {
        return $('~password') // substituir
    }

    get loginBtn() {
        return $('~login-btn') // substituir
    }

    async login(user, pass) {
        await this.email.waitForDisplayed({ timeout: 10000 })
        await this.email.setValue(user)
        await this.password.setValue(pass)
        await this.loginBtn.click()
    }
}

export default new LoginPage()