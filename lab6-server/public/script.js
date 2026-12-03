'use strict';

// Номер варіанта = порядковий номер у журналі групи
const VARIANT = 7;
// Через скільки показати форму зворотного зв'язку (1 хвилина)
const FEEDBACK_DELAY_MS = 60 * 1000;

/* ============================================================
   Безпечна робота зі сховищами браузера
   (у приватному режимі або з вимкненими даними сайту вони можуть кидати помилку)
   ============================================================ */
function storageGet(storage, key) {
  try {
    return storage.getItem(key);
  } catch (error) {
    console.warn('Сховище недоступне:', error);
    return null;
  }
}

function storageSet(storage, key, value) {
  try {
    storage.setItem(key, value);
  } catch (error) {
    console.warn('Не вдалося записати в сховище:', error);
  }
}

/* ============================================================
   1. Інформація про систему та браузер → localStorage → футер
   ============================================================ */
const INFO_LABELS = {
  userAgent: 'Рядок User-Agent',
  platform: 'Платформа (navigator.platform)',
  uaPlatform: 'Операційна система (User-Agent Client Hints)',
  browserBrands: 'Браузер і версія',
  mobile: 'Мобільний пристрій',
  language: 'Мова браузера',
  languages: 'Бажані мови',
  cookieEnabled: 'Cookie дозволені',
  online: 'Є з\'єднання з мережею',
  cpuCores: 'Логічних ядер процесора',
  deviceMemoryGB: 'Оперативна пам\'ять, ГБ (приблизно)',
  screen: 'Розмір екрана',
  pixelRatio: 'Щільність пікселів',
  timeZone: 'Часовий пояс',
  savedAt: 'Коли збережено',
  theme: 'Поточна тема',
};

function collectSystemInfo() {
  const nav = window.navigator;
  const info = {
    userAgent: nav.userAgent,
    platform: nav.platform || 'невідомо',
    language: nav.language,
    languages: (nav.languages || []).join(', '),
    cookieEnabled: nav.cookieEnabled,
    online: nav.onLine,
    cpuCores: nav.hardwareConcurrency ?? 'невідомо',
    deviceMemoryGB: nav.deviceMemory ?? 'невідомо',
    screen: `${window.screen.width} × ${window.screen.height}`,
    pixelRatio: window.devicePixelRatio,
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    savedAt: new Date().toLocaleString('uk-UA'),
  };

  // Додаткові дані, які надають браузери на основі Chromium
  if (nav.userAgentData) {
    info.uaPlatform = nav.userAgentData.platform || 'невідомо';
    info.browserBrands = nav.userAgentData.brands
      .map((item) => `${item.brand} ${item.version}`)
      .join(', ');
    info.mobile = nav.userAgentData.mobile;
  }

  return info;
}

function formatValue(value) {
  if (value === true) return 'так';
  if (value === false) return 'ні';
  return String(value);
}

function addStorageRow(list, label, value) {
  const term = document.createElement('dt');
  const description = document.createElement('dd');
  term.textContent = label;
  description.textContent = formatValue(value); // textContent, а не innerHTML: без ризику XSS
  list.append(term, description);
}

// Показує в футері ВСЕ, що зараз лежить у localStorage
function renderLocalStorage() {
  const list = document.getElementById('storage-info');
  list.replaceChildren();

  let keys = [];
  try {
    keys = Object.keys(localStorage).sort();
  } catch (error) {
    addStorageRow(list, 'localStorage', 'недоступне в цьому браузері');
    return;
  }

  for (const key of keys) {
    const raw = storageGet(localStorage, key);
    let value = raw;
    try {
      value = JSON.parse(raw);
    } catch {
      // звичайний рядок, не JSON
    }

    if (value && typeof value === 'object') {
      for (const [field, fieldValue] of Object.entries(value)) {
        addStorageRow(list, INFO_LABELS[field] || `${key}.${field}`, fieldValue);
      }
    } else {
      addStorageRow(list, INFO_LABELS[key] || key, value);
    }
  }
}

function saveSystemInfo() {
  storageSet(localStorage, 'systemInfo', JSON.stringify(collectSystemInfo()));
}

/* ============================================================
   2. Відгуки з сервера (JSONPlaceholder)
   ============================================================ */
function createReviewCard(comment) {
  const article = document.createElement('article');
  article.className = 'review';

  const title = document.createElement('h3');
  title.textContent = comment.name;

  const author = document.createElement('p');
  author.className = 'review-author';
  author.textContent = comment.email;

  const text = document.createElement('p');
  text.textContent = comment.body;

  article.append(title, author, text);
  return article;
}

async function loadReviews() {
  const list = document.getElementById('reviews-list');
  const status = document.getElementById('reviews-status');
  const url = `https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Сервер відповів кодом ${response.status}`);
    }
    const comments = await response.json();

    // Показуємо в тому порядку, в якому їх повернув сервер
    comments.forEach((comment) => list.append(createReviewCard(comment)));
    status.textContent = `Отримано відгуків: ${comments.length}`;
  } catch (error) {
    status.textContent = 'Не вдалося завантажити відгуки. Перевірте з\'єднання та оновіть сторінку.';
    console.error('Помилка завантаження відгуків:', error);
  }
}

/* ============================================================
   3. Модальне вікно з формою зворотного зв'язку
   ============================================================ */
function setupFeedbackDialog() {
  const dialog = document.getElementById('feedback-dialog');
  const openButton = document.getElementById('feedback-open');
  const closeButton = document.getElementById('feedback-close');

  const open = () => {
    if (!dialog.open) dialog.showModal();
  };

  openButton.addEventListener('click', open);
  closeButton.addEventListener('click', () => dialog.close());
  setupFeedbackSubmit();

  // Автоматично показуємо лише один раз за сеанс
  if (storageGet(sessionStorage, 'feedbackShown')) return;

  setTimeout(() => {
    open();
    storageSet(sessionStorage, 'feedbackShown', '1');
  }, FEEDBACK_DELAY_MS);
}

// ЛР6: надсилання форми на власний сервер у форматі JSON
function setupFeedbackSubmit() {
  const form = document.getElementById('feedback-form');
  const status = document.getElementById('form-status');
  const submitButton = form.querySelector('button[type="submit"]');

  const showStatus = (text, isError) => {
    status.textContent = text;
    status.classList.toggle('is-error', isError);
    status.hidden = false;
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault(); // не перезавантажувати сторінку

    const values = Object.fromEntries(new FormData(form));
    const payload = {
      name: values.name,
      email: values.email,
      subject: values.subject,
      message: values.message,
      phone: values.phone,
    };

    submitButton.disabled = true;
    try {
      const response = await fetch('/api/contact', { // відносна адреса: той самий сервер
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => ({}));

      if (response.ok && result.ok) {
        showStatus(`${result.message} Номер звернення: ${result.id}`, false);
        form.reset(); // очищаємо лише після успіху
      } else {
        showStatus(result.error || `Помилка: сервер відповів кодом ${response.status}.`, true);
      }
    } catch (error) {
      console.error('Помилка надсилання форми:', error);
      showStatus('Не вдалося зв\'язатися із сервером. Перевірте, чи він запущений.', true);
    } finally {
      submitButton.disabled = false;
    }
  });
}

/* ============================================================
   4. Денна / нічна тема
   ============================================================ */
// Денна тема з 07:00 до 21:00, нічна — в усі інші години
function themeByTime(date = new Date()) {
  const hour = date.getHours();
  return hour >= 7 && hour < 21 ? 'light' : 'dark';
}

function setupTheme() {
  const button = document.getElementById('theme-toggle');
  let manualTheme = null; // тема, обрана кнопкою; null — керує годинник

  const apply = (theme) => {
    const isDark = theme === 'dark';
    document.body.classList.toggle('dark', isDark);
    button.textContent = isDark ? '☀ Денна тема' : '☾ Нічна тема';
    button.setAttribute('aria-pressed', String(isDark));
    storageSet(localStorage, 'theme', theme);
    renderLocalStorage();
  };

  button.addEventListener('click', () => {
    const current = document.body.classList.contains('dark') ? 'dark' : 'light';
    manualTheme = current === 'dark' ? 'light' : 'dark';
    apply(manualTheme);
  });

  apply(themeByTime());

  // Щохвилини перевіряємо час, щоб тема змінилася сама о 07:00 і 21:00
  setInterval(() => {
    if (manualTheme === null) apply(themeByTime());
  }, 60 * 1000);
}

/* ============================================================
   Запуск
   ============================================================ */
saveSystemInfo();
setupTheme(); // також показує вміст localStorage у футері
loadReviews();
setupFeedbackDialog();
