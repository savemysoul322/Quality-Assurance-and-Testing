class UniversityPage {
  constructor(page) {
    this.page = page;
    // В шапке сайта есть ещё один поиск с такой же подписью.
    const main = page.getByRole('main');
    this.search = main.getByRole('textbox', { name: 'Начните поиск', exact: true });
    this.cards = main.getByRole('article');
    this.empty = main.getByText('По вашему запросу ничего не найдено', { exact: true });

    // У кнопки «+» нет подписи. Находим её по заголовку раздела.
    const section = page.getByRole('heading', { name: 'Особенности поступления', exact: true });
    this.toggle = main.locator('.js-accordion-toggle').filter({ has: section }).getByRole('button');
    const question = page.getByRole('heading', {
      name: 'Какие ЕГЭ нужны для поступления?',
      exact: true,
    });
    this.answer = main.getByRole('listitem').filter({ has: question });
    this.programs = this.answer.getByRole('link', { name: /Образовательные программы/ });
  }

  async openCatalog() {
    await this.page.goto('/education/bach/op/', { waitUntil: 'domcontentloaded' });
  }

  async findProgram(query) {
    await this.search.fill(query);
  }

  async openFAQ() {
    await this.page.goto('/about/questions/', { waitUntil: 'domcontentloaded' });
  }

  async showAdmission() {
    await this.toggle.press('Enter');
  }
}

module.exports = { UniversityPage };
