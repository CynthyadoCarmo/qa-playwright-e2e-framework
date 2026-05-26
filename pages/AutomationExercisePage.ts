import { Page } from '@playwright/test'

export class AutomationExercisePage {

    readonly page: Page

    constructor(page: Page) {
        this.page = page
    }

    async acessarSite() {

        await this.page.goto(
            'https://automationexercise.com/'
        )
    }

    async clicarSignupLogin() {

        await this.page.click(
            'a[href="/login"]'
        )
    }

    async realizarCadastro(userData: any) {

        await this.page.fill(
            'input[data-qa="signup-name"]',
            userData.name
        )

        await this.page.fill(
            'input[data-qa="signup-email"]',
            userData.email
        )

        await this.page.click(
            'button[data-qa="signup-button"]'
        )

        await this.page.check(
            '#id_gender2'
        )

        await this.page.fill(
            '#password',
            userData.password
        )

        await this.page.selectOption(
            '#days',
            '10'
        )

        await this.page.selectOption(
            '#months',
            '5'
        )

        await this.page.selectOption(
            '#years',
            '1995'
        )

        await this.page.fill(
            '#first_name',
            userData.firstName
        )

        await this.page.fill(
            '#last_name',
            userData.lastName
        )

        await this.page.fill(
            '#address1',
            userData.address
        )

        await this.page.selectOption(
            '#country',
            'Canada'
        )

        await this.page.fill(
            '#state',
            userData.state
        )

        await this.page.fill(
            '#city',
            userData.city
        )

        await this.page.fill(
            '#zipcode',
            userData.zipcode
        )

        await this.page.fill(
            '#mobile_number',
            userData.mobile
        )

        await this.page.click(
            'button[data-qa="create-account"]'
        )

        await this.page.click(
            'a[data-qa="continue-button"]'
        )
    }

    async adicionarProdutoCarrinho() {

    await this.page.goto(
        'https://automationexercise.com/product_details/1'
    )

    await this.page.waitForTimeout(2000)

    await this.page.locator(
        'button.cart'
    ).click({
        force: true
    })

    await this.page.waitForTimeout(2000)

    await this.page.goto(
        'https://automationexercise.com/view_cart'
    )
}
        

    async acessarCarrinho() {

        await this.page.click(
            'a[href="/view_cart"]'
        )
    }

async realizarCheckout() {

    await this.page.goto(
        'https://automationexercise.com/checkout'
    )

    await this.page.waitForTimeout(3000)
}

    async realizarPagamento() {

    await this.page.goto(
        'https://automationexercise.com/payment'
    )

    await this.page.waitForTimeout(3000)

    await this.page.fill(
        'input[data-qa="name-on-card"]',
        'Teste Playwright'
    )

    await this.page.fill(
        'input[data-qa="card-number"]',
        '4111111111111111'
    )

    await this.page.fill(
        'input[data-qa="cvc"]',
        '123'
    )

    await this.page.fill(
        'input[data-qa="expiry-month"]',
        '12'
    )

    await this.page.fill(
        'input[data-qa="expiry-year"]',
        '2030'
    )

    await this.page.locator(
        'button[data-qa="pay-button"]'
    ).click({
        force: true
    })
}

    async excluirConta() {

   await this.page.locator(
      'a[data-product-id="1"]'
   )
}

        
    }
