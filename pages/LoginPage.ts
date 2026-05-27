import { Page } from '@playwright/test'

export class LoginPage {

    readonly page: Page

    readonly usernameInput = 'input[name="username"]'

    readonly passwordInput = 'input[name="password"]'

    readonly loginButton = 'button[type="submit"]'

    readonly mensagemErro = '.oxd-alert-content-text'

    constructor(page: Page) {

        this.page = page
    }

    async acessarSite(): Promise<void> {

        await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login', {
  waitUntil: 'networkidle',
  timeout: 90000
     })
    }

    async preencherUsuario(usuario: string): Promise<void> {

        await this.page.fill(this.usernameInput, usuario)
    }

    async preencherSenha(senha: string): Promise<void> {

        await this.page.fill(this.passwordInput, senha)
    }

    async clicarLogin(): Promise<void> {

        await this.page.click(this.loginButton)
    }

    async realizarLogin(
        usuario: string,
        senha: string
    ): Promise<void> {

        await this.preencherUsuario(usuario)

        await this.preencherSenha(senha)

        await this.clicarLogin()
    }
}