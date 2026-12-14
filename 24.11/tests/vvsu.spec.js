const { test, expect } = require('@playwright/test');
const { CatalogPage } = require('../pages/CatalogPage');
const { FAQPage } = require('../pages/FAQPage');
const { catalog, admission } = require('../data/university');

test('В1. Поиск оставляет только программы по запросу', async ({ page }) => {
  const site = new CatalogPage(page);
  await site.open();
  const unrelated = site.cardsWithout(catalog.program);
  await expect(unrelated).not.toHaveCount(0);

  await site.findProgram(catalog.program);

  await expect(unrelated).toHaveCount(0);
  await expect(site.programLink(catalog.program)).toBeVisible();
});

test('В2. Поиск без совпадений заменяет карточки сообщением', async ({ page }) => {
  const site = new CatalogPage(page);
  await site.open();
  await expect(site.firstCard).toBeVisible();

  await site.findProgram(catalog.noMatch);

  await expect(site.emptyMessage).toBeVisible();
  await expect(site.cards).toHaveCount(0);
});

test('В3. В ответе про ЕГЭ есть подсказка и ссылка на программы', async ({ page }) => {
  const faq = new FAQPage(page);
  await faq.open();
  await faq.showAdmission();
  await faq.scrollToPrograms();

  await expect(faq.answer).toContainText(admission.hint);
  await expect(faq.programs).toBeInViewport();
  await expect(faq.programs).toHaveAttribute('href', admission.programsURL);
});
