class FAQPage {
  constructor(page) {
    this.page = page;
    const main = page.getByRole('main');
    // У кнопки «+» нет подписи, поэтому ищем её по заголовку раздела.
    const section = page.getByRole('heading', { name: 'Особенности поступления', exact: true });
    this.toggle = main.locator('.js-accordion-toggle').filter({ has: section }).getByRole('button');

    const question = page.getByRole('heading', {
      name: 'Какие ЕГЭ нужны для поступления?',
      exact: true,
    });
    this.answer = main.getByRole('listitem').filter({ has: question });
    this.programs = this.answer.getByRole('link', { name: /Образовательные программы/ });
  }

  async open() {
    await this.page.goto('/about/questions/', { waitUntil: 'domcontentloaded' });
  }

  async showAdmission() {
    await this.toggle.press('Enter');
  }

  async scrollToPrograms() {
    await this.programs.scrollIntoViewIfNeeded();
  }
}

module.exports = { FAQPage };
