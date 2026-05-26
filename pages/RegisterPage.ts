import { Page } from '@playwright/test'

export class RegisterPage {

    readonly page: Page

    readonly firstName =
        'input[placeholder="First Name"]'

    readonly lastName =
        'input[placeholder="Last Name"]'

    readonly email =
        'input[type="email"]'

    readonly phone =
        'input[type="tel"]'

    readonly maleGender =
        'input[value="Male"]'

    readonly password =
        '#firstpassword'

    readonly confirmPassword =
        '#secondpassword'

    readonly submitButton =
        '#submitbtn'

    constructor(page: Page) {

        this.page = page
    }

    async acessarSite(): Promise<void> {

        await this.page.goto(
            'https://demo.automationtesting.in/Register.html'
        )
    }

    async preencherCadastro(): Promise<void> {

        await this.page.fill(
            this.firstName,
            'Cynthya'
        )

        await this.page.fill(
            this.lastName,
            'QA'
        )

        await this.page.fill(
            this.email,
            `cynthya${Date.now()}@test.com`
        )

        await this.page.fill(
            this.phone,
            '11999999999'
        )

        await this.page.check(
            this.maleGender
        )

        await this.page.fill(
            this.password,
            'Teste123'
        )

        await this.page.fill(
            this.confirmPassword,
            'Teste123'
        )
    }

    async clicarSubmit(): Promise<void> {

        await this.page.click(
            this.submitButton
        )
    }
}