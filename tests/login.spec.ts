import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { userData } from '../fixtures/userData'

test.describe('Login OrangeHRM', () => {

  test('Login com sucesso', async ({ page }) => {
    const loginPage = new LoginPage(page)

    await loginPage.acessarSite()

    await loginPage.realizarLogin(
      userData.usuarioValido,
      userData.senhaValida
    )

    // 🔥 validação correta (estado final da aplicação)
    await loginPage.esperarLoginComSucesso()

    await expect(page).toHaveURL(/dashboard/)
  })

  test('Login inválido', async ({ page }) => {
    const loginPage = new LoginPage(page)

    await loginPage.acessarSite()

    await loginPage.realizarLogin(
      userData.usuarioInvalido,
      userData.senhaInvalida
    )

    // 🔥 validação centralizada no Page Object
    await loginPage.esperarErroLogin()

    await expect(page.locator(loginPage.mensagemErro))
      .toContainText('Invalid credentials')
  })

})