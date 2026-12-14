const path = require('node:path');
const { pathToFileURL } = require('node:url');

const APP_URL = pathToFileURL(path.join(__dirname, '..', 'demo', 'checkout.html')).href;

class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.name = page.getByLabel('Имя', { exact: true });
    this.email = page.getByLabel('Электронная почта');
    this.city = page.getByLabel('Город');
    this.delivery = page.getByLabel('Способ получения');
    this.promo = page.getByLabel('Промокод');
    this.saving = page.getByTestId('saving');
    this.total = page.getByTestId('total');
    this.error = page.getByRole('alert');
    this.result = page.getByRole('status');
    this.submitButton = page.getByRole('button', { name: 'Оформить заказ' });
  }

  async open() {
    await this.page.goto(APP_URL);
  }

  async fillOrder({ name, email, city, delivery, promo = '' }) {
    await this.setName(name);
    await this.email.fill(email);
    await this.city.fill(city);
    await this.delivery.selectOption({ label: delivery });
    await this.promo.fill(promo);
  }

  async setName(name) {
    await this.name.fill(name);
  }

  async submit() {
    await this.submitButton.click();
  }
}

module.exports = { CheckoutPage };
