import { test, expect }
from '@playwright/test'

import { RegisterPage }
from '../pages/RegisterPage'

test.describe(
    'Cadastro Automation Testing',
    () => {

    test(
        'Realizar cadastro com sucesso',
        async ({ page }) => {

        const registerPage =
            new RegisterPage(page)

        await registerPage.acessarSite()

        await registerPage.preencherCadastro()

        await registerPage.clicarSubmit()

        await expect(page.locator('body'))
    .toContainText('Automation Demo Site')
    })
})