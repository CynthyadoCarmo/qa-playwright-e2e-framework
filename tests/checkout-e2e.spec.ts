import { test, expect }
from '@playwright/test'

import { AutomationExercisePage }
from '../pages/AutomationExercisePage'

import { userData }
from '../fixtures/userData'

test.describe(
    'Checkout E2E Automation Exercise',
    () => {

    test(
        'Fluxo completo checkout',
        async ({ page }) => {

        const automationPage =
            new AutomationExercisePage(page)

        await automationPage.acessarSite()

        await automationPage.clicarSignupLogin()

        await automationPage.realizarCadastro(
            userData
        )

        await automationPage.adicionarProdutoCarrinho()

        await automationPage.acessarCarrinho()

        await expect(page)
            .toHaveURL(/view_cart/)

        await automationPage.realizarCheckout()

        await automationPage.realizarPagamento()

        await expect(
            page.locator('body')
        ).toContainText(
            'Order Placed!'
        )

        await automationPage.excluirConta()
    })
})