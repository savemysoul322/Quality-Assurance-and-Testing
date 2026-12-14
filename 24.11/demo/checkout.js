const form = document.querySelector('form');
const nameInput = document.querySelector('#name');
const email = document.querySelector('#email');
const city = document.querySelector('#city');
const delivery = document.querySelector('#delivery');
const promo = document.querySelector('#promo');
const error = document.querySelector('#error');
const result = document.querySelector('#result');

const rubles = value => value.toLocaleString('ru-RU') + ' ₽';
const rates = new Map([['KEDR10', 10], ['KEDR15', 15]]);
const promoCode = () => promo.value.trim().toUpperCase();

function updateTotal() {
  const price = 1580;
  const saving = price * (rates.get(promoCode()) ?? 0) / 100;
  const total = price - saving;

  document.querySelector('#price').textContent = rubles(price);
  document.querySelector('[data-testid="saving"]').textContent = rubles(saving);
  document.querySelector('[data-testid="total"]').textContent = rubles(total);
  return total;
}

function clearMessages() {
  error.textContent = '';
  result.textContent = '';
  form.querySelector('[aria-invalid]')?.removeAttribute('aria-invalid');
}

function showError(field, message) {
  error.textContent = message;
  field.setAttribute('aria-invalid', 'true');
  field.focus();
}

form.addEventListener('input', () => {
  clearMessages();
  updateTotal();
});

form.addEventListener('submit', event => {
  event.preventDefault();
  clearMessages();
  if (nameInput.value.trim().length < 2) {
    return showError(nameInput, 'Имя должно содержать хотя бы два символа.');
  }
  if (!email.validity.valid) {
    return showError(email, 'Проверьте адрес электронной почты.');
  }
  if (!city.value.trim()) {
    return showError(city, 'Укажите город.');
  }
  if (promoCode() && !rates.has(promoCode())) {
    return showError(promo, 'Такого промокода нет.');
  }

  const method = delivery.value === 'courier' ? 'Курьер' : 'Самовывоз';
  result.textContent = `Учебный заказ оформлен. ${method} · ${city.value.trim()} · ${rubles(updateTotal())}`;
});

updateTotal();
