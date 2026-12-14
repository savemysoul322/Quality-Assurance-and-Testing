const { test, expect } = require('@playwright/test');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { order, discounts, invalid } = require('../data/orders');

for (const { id, promo, saving, total } of discounts) {
  test(`${id}. Заказ ${promo || 'без промокода'} — итог ${total}`, async ({ page }) => {
    const checkout = new CheckoutPage(page);
    await checkout.open();
    await checkout.fillOrder({ ...order, promo });

    await expect(checkout.saving).toHaveText(saving);
    await expect(checkout.total).toHaveText(total);
    await checkout.submit();

    await expect(checkout.error).toBeEmpty();
    await expect(checkout.result).toHaveText(
      `Учебный заказ оформлен. ${order.delivery} · ${order.city} · ${total}`
    );
  });
}

test('К4. Адрес без @ блокирует оформление заказа', async ({ page }) => {
  const checkout = new CheckoutPage(page);
  await checkout.open();
  await checkout.fillOrder({ ...order, email: invalid.email });
  await checkout.submit();

  await expect(checkout.error).toHaveText('Проверьте адрес электронной почты.');
  await expect(checkout.email).toBeFocused();
  await expect(checkout.result).toBeEmpty();
});

test('К5. Имя из одного символа отклоняется, из двух принимается', async ({ page }) => {
  const checkout = new CheckoutPage(page);
  await checkout.open();
  await checkout.fillOrder({ ...order, name: invalid.shortName });
  await checkout.submit();

  await expect(checkout.error).toHaveText('Имя должно содержать хотя бы два символа.');
  await expect(checkout.name).toBeFocused();
  await expect(checkout.result).toBeEmpty();

  await checkout.setName(order.name);
  await checkout.submit();
  await expect(checkout.error).toBeEmpty();
  await expect(checkout.result).toContainText('Учебный заказ оформлен');
});
