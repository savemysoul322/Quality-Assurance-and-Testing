const order = {
  name: 'Ян',
  email: 'student@example.org',
  city: 'Пермь',
  delivery: 'Курьер',
};

// Ожидаемые суммы заданы независимо от расчёта на странице магазина.
const discounts = [
  { id: 'К1', promo: '',       saving: '0 ₽',   total: '1 580 ₽' },
  { id: 'К2', promo: 'KEDR10', saving: '158 ₽', total: '1 422 ₽' },
  { id: 'К3', promo: 'KEDR15', saving: '237 ₽', total: '1 343 ₽' },
];

const invalid = { email: 'student.example.org', shortName: 'Я' };

module.exports = { order, discounts, invalid };
