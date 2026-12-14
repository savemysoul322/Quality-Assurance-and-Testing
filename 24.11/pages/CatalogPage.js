class CatalogPage {
  constructor(page) {
    this.page = page;
    // В шапке сайта есть одноимённый поиск. Нужен только поиск в каталоге.
    const main = page.getByRole('main');
    this.search = main.getByRole('textbox', { name: 'Начните поиск', exact: true });
    this.cards = main.getByRole('article');
    this.firstCard = this.cards.first();
    this.emptyMessage = main.getByText('По вашему запросу ничего не найдено', { exact: true });
  }

  async open() {
    await this.page.goto('/education/bach/op/', { waitUntil: 'domcontentloaded' });
  }

  async findProgram(query) {
    await this.search.fill(query);
  }

  cardsWithout(query) {
    return this.cards.filter({ hasNotText: query });
  }

  programLink(query) {
    return this.cards.getByRole('link').filter({ hasText: query }).first();
  }
}

module.exports = { CatalogPage };
