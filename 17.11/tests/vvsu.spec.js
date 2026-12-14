const { test, expect } = require('@playwright/test');
const { UniversityPage } = require('../pages/UniversityPage');

test('В1. Поиск оставляет только программы по запросу', async ({ page }) => {
  const site = new UniversityPage(page);
  const query = 'Программная инженерия';
  await site.openCatalog();

  // Если поиск не сработает, посторонние карточки останутся в списке.
  const unrelated = site.cards.filter({ hasNotText: query });
  await expect(unrelated.first()).toBeVisible();
  await site.findProgram(query);

  await expect(unrelated).toHaveCount(0);
  await expect(site.cards.getByRole('link').filter({ hasText: query }).first()).toBeVisible();
});

test('В2. Поиск без совпадений заменяет карточки сообщением', async ({ page }) => {
  const site = new UniversityPage(page);
  await site.openCatalog();
  await expect(site.cards.first()).toBeVisible();

  await site.findProgram('zzxxyyqq987654');

  await expect(site.empty).toBeVisible();
  await expect(site.cards).toHaveCount(0);
});

test('В3. В ответе про ЕГЭ есть подсказка и ссылка на программы', async ({ page }) => {
  const site = new UniversityPage(page);
  await site.openFAQ();
  await site.showAdmission();

  await expect(site.answer).toContainText('Калькулятор ЕГЭ');
  await site.programs.scrollIntoViewIfNeeded();
  await expect(site.programs).toBeInViewport();
  await expect(site.programs).toHaveAttribute('href', 'https://www.vvsu.ru/admission/bach_spec/op/');
});
