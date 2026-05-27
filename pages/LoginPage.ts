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
    await this.page.goto(
      'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
      { waitUntil: 'domcontentloaded' }
    )

    // 🔥 espera a tela de login realmente estar pronta (robusto para WebKit/Firefox)
    await this.page.waitForSelector(this.usernameInput, {
      state: 'visible',
      timeout: 15000
    })
  }

  async preencherUsuario(usuario: string): Promise<void> {
    await this.page.locator(this.usernameInput).fill(usuario)
  }

  async preencherSenha(senha: string): Promise<void> {
    await this.page.locator(this.passwordInput).fill(senha)
  }

  async clicarLogin(): Promise<void> {
    // 🔥 click sem esperar navegação (evita timeout em Firefox/WebKit)
    await this.page.locator(this.loginButton).click()
  }

  async realizarLogin(usuario: string, senha: string): Promise<void> {
    await this.preencherUsuario(usuario)
    await this.preencherSenha(senha)

    await this.clicarLogin()
  }

  // 🔥 helpers para validação no TESTE (não no Page Object)
  async esperarLoginComSucesso(): Promise<void> {
    await this.page.waitForSelector('.oxd-topbar-header-breadcrumb', {
      state: 'visible',
      timeout: 10000
    })
  }

  async esperarErroLogin(): Promise<void> {
    await this.page.waitForSelector(this.mensagemErro, {
      state: 'visible',
      timeout: 10000
    })
  }
}