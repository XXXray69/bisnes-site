const contacts = {
  telegram: '@DevLaunch64',
  phone: '+7 960 342-07-60',
  email: 'vektor-nst@yandex.ru',
  max: 'По номеру телефона'
};

const stack = ['Python', 'Java', 'C / C++', 'PHP', 'JS', 'HTML / CSS', 'MySQL', 'Telegram', 'ВКонтакте', 'MAX', 'CRM', 'Google Sheets'];

const tariffs = [
  { title: 'Эконом', subtitle: 'Одностраничник до 5 блоков', price: 'от 6 000 ₽', items: ['адаптивный сайт', 'установка на хостинг', 'доменное имя', 'SEO-оптимизация', 'форма обратной связи', 'подбор картинок', 'наполнение контентом', 'срок: 2–5 дней'] },
  { title: 'Стандарт', subtitle: 'Небольшой блог со статьями', price: 'от 15 000 ₽', featured: true, items: ['адаптивный сайт', 'установка на хостинг', 'доменное имя', 'SEO-оптимизация', 'форма заказа', 'Google / CRM по ТЗ', 'наполнение контентом', 'срок: 5–10 дней'] },
  { title: 'Бизнес', subtitle: 'Бизнес-сайт или интернет-магазин', price: 'от 35 000 ₽', items: ['до 5 страниц, включая главную', 'каталог / карточки товаров', 'форма заказа и оплаты по ТЗ', 'онлайн-консультант', 'автонаполнение по ТЗ', 'расширенная админ-панель', 'неограниченные правки', 'срок: 13 дней'] }
];

const orderSteps = [
  ['1', 'Бриф', 'задача, примеры, контент, доступы'],
  ['2', 'Структура', 'сценарии, страницы, роли, интеграции'],
  ['3', 'Разработка', 'бот, сайт, формы, админка, оплата'],
  ['4', 'Тестирование', 'проверка логики, правки, стабильность'],
  ['5', 'Запуск', 'хостинг, домен, передача доступов']
];

function renderStack() {
  document.getElementById('stack').innerHTML = stack.map(item => `<span>${item}</span>`).join('');
}

function renderPricing() {
  document.getElementById('pricing').innerHTML = tariffs.map(tariff => `
    <article class="card price ${tariff.featured ? 'featured' : ''}">
      <h3>${tariff.title}</h3>
      <p>${tariff.subtitle}</p>
      <div class="price__value">${tariff.price}</div>
      <ul>${tariff.items.map(item => `<li>${item}</li>`).join('')}</ul>
    </article>
  `).join('');
}

function renderTimeline() {
  document.getElementById('timeline').innerHTML = orderSteps.map(([num, title, text]) => `
    <div><b>${num}</b><h3>${title}</h3><p>${text}</p></div>
  `).join('');
}

function renderContacts() {
  const rows = [
    ['Telegram', contacts.telegram],
    ['Телефон', contacts.phone],
    ['Email', contacts.email],
    ['MAX', contacts.max]
  ];
  document.getElementById('contactsList').innerHTML = rows.map(([label, value]) => `
    <div class="contact-row"><b>${label}</b><span>${value}</span></div>
  `).join('');
  document.getElementById('contactButton').href = `https://t.me/${contacts.telegram.replace('@', '')}`;
}

function initMenu() {
  const burger = document.querySelector('.burger');
  const nav = document.querySelector('.nav');
  burger.addEventListener('click', () => nav.classList.toggle('open'));
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));
}

function initReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

function initGlow() {
  const glow = document.querySelector('.cursor-glow');
  window.addEventListener('pointermove', event => {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  });
}

renderStack();
renderPricing();
renderTimeline();
renderContacts();
initMenu();
initReveal();
initGlow();
document.getElementById('year').textContent = new Date().getFullYear();
