// Лабораторна робота №6. Варіант 7: фреймворк Koa, додаткове поле phone.
import Koa from 'koa';
import serve from 'koa-static';
import { bodyParser } from '@koa/bodyparser';
import { appendFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';

/* ---------- Налаштування ---------- */
const HOST = '0.0.0.0'; // приймати з'єднання з усіх мережевих інтерфейсів
const PORT = 3000;

// Абсолютні шляхи від каталогу проєкту (а не від поточної теки терміналу)
const PROJECT_DIR = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(PROJECT_DIR, 'public');
const DATA_DIR = path.join(PROJECT_DIR, 'data'); // поза public/ — назовні не віддається
const FEEDBACK_FILE = path.join(DATA_DIR, 'feedback.jsonl');

// Максимальна довжина полів (у символах)
const MAX_LENGTH = { name: 100, email: 254, subject: 150, message: 5000, phone: 30 };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Варіант 7: телефон необов'язковий; якщо заповнений — лише +, цифри, пробіли, ( ) і -
const PHONE_PATTERN = /^[0-9+() -]+$/;

/* ---------- Валідація ---------- */
function isPlainObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

// Повертає { error } або { data } з уже очищеними значеннями
function validateFeedback(body) {
  if (!isPlainObject(body)) {
    return { error: 'Тіло запиту має бути JSON-об\'єктом.' };
  }

  const required = [
    ['name', 'Вкажіть ім\'я.'],
    ['email', 'Вкажіть адресу електронної пошти.'],
    ['subject', 'Вкажіть тему звернення.'],
    ['message', 'Напишіть текст повідомлення.'],
  ];

  const data = {};
  for (const [field, emptyMessage] of required) {
    const value = body[field];
    if (typeof value !== 'string') {
      return { error: `Поле ${field} має бути рядком.` };
    }
    const trimmed = value.trim();
    if (trimmed === '') {
      return { error: emptyMessage };
    }
    if (trimmed.length > MAX_LENGTH[field]) {
      return { error: `Поле ${field} задовге (максимум ${MAX_LENGTH[field]} символів).` };
    }
    data[field] = trimmed;
  }

  if (!EMAIL_PATTERN.test(data.email)) {
    return { error: 'Вкажіть коректну адресу електронної пошти.' };
  }

  // Додаткове поле варіанта 7: phone
  const phone = body.phone;
  if (phone === undefined || phone === null || (typeof phone === 'string' && phone.trim() === '')) {
    data.phone = null; // поле необов'язкове
  } else {
    if (typeof phone !== 'string') {
      return { error: 'Поле phone має бути рядком.' };
    }
    const trimmedPhone = phone.trim();
    if (trimmedPhone.length > MAX_LENGTH.phone) {
      return { error: `Номер телефону задовгий (максимум ${MAX_LENGTH.phone} символів).` };
    }
    if (!PHONE_PATTERN.test(trimmedPhone)) {
      return { error: 'Номер телефону може містити лише +, цифри, пробіли, дужки ( ) і дефіс -.' };
    }
    data.phone = trimmedPhone;
  }

  return { data };
}

/* ---------- Застосунок ---------- */
const app = new Koa();

// 1. Перехоплення помилок: клієнт отримує коротку JSON-відповідь без шляхів і стеку викликів
app.use(async (ctx, next) => {
  try {
    await next();
  } catch (error) {
    const status = error.status || error.statusCode || 500;

    if (status === 413 || error.type === 'entity.too.large') {
      ctx.status = 413;
      ctx.body = { ok: false, error: 'Запит завеликий (максимум 10 КБ).' };
    } else if (error.type === 'entity.parse.failed') {
      ctx.status = 400;
      ctx.body = { ok: false, error: 'Тіло запиту має бути коректним JSON.' };
    } else if (status >= 400 && status < 500) {
      // Інші помилки клієнта, напр. спроба вийти за межі public/ через «../» (403)
      ctx.status = status;
      ctx.body = { ok: false, error: status === 403 ? 'Доступ заборонено.' : 'Некоректний запит.' };
    } else {
      console.error('Неочікувана помилка сервера:', error);
      ctx.status = 500;
      ctx.body = { ok: false, error: 'Внутрішня помилка сервера.' };
    }
  }
});

// 2. Розбір JSON у тілі запиту (лише JSON, не більше 10 КБ)
app.use(bodyParser({ enableTypes: ['json'], jsonLimit: '10kb' }));

// 3. Маршрут POST /api/contact
app.use(async (ctx, next) => {
  if (ctx.path !== '/api/contact') {
    return next();
  }
  if (ctx.method !== 'POST') {
    ctx.status = 405;
    ctx.set('Allow', 'POST');
    ctx.body = { ok: false, error: 'Дозволено лише метод POST.' };
    return;
  }
  if (!ctx.is('application/json')) {
    ctx.status = 400;
    ctx.body = { ok: false, error: 'Потрібен заголовок Content-Type: application/json.' };
    return;
  }

  const { error, data } = validateFeedback(ctx.request.body);
  if (error) {
    ctx.status = 400;
    ctx.body = { ok: false, error };
    return;
  }

  // id і createdAt створює сервер, а не браузер
  const record = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    name: data.name,
    email: data.email,
    subject: data.subject,
    message: data.message,
    phone: data.phone,
  };

  try {
    await mkdir(DATA_DIR, { recursive: true });
    await appendFile(FEEDBACK_FILE, JSON.stringify(record) + '\n', 'utf8');
  } catch (fileError) {
    console.error('Не вдалося записати звернення у файл:', fileError);
    ctx.status = 500;
    ctx.body = { ok: false, error: 'Не вдалося зберегти звернення. Спробуйте пізніше.' };
    return;
  }

  console.log(`Збережено звернення ${record.id}`);
  ctx.status = 201;
  ctx.body = { ok: true, message: 'Звернення збережено локально.', id: record.id };
});

// 4. Статичні файли сайту лише з каталогу public/
app.use(serve(PUBLIC_DIR));

// Помилки поза обробниками (наприклад, клієнт закрив з'єднання під час передавання файлу)
app.on('error', (error) => {
  if (error.code === 'ERR_STREAM_PREMATURE_CLOSE' || error.code === 'ECONNRESET') {
    return; // клієнт сам перервав з'єднання — це не збій сервера
  }
  console.error('Помилка сервера:', error);
});

const server = app.listen(PORT, HOST, () => {
  console.log(`Сервер працює: http://localhost:${PORT}`);
  console.log(`З іншого пристрою в тій самій мережі: http://<IP-адреса цього комп'ютера>:${PORT}`);
});

// Акуратна зупинка за Ctrl+C
process.on('SIGINT', () => {
  console.log('\nЗупиняю сервер…');
  server.close(() => process.exit(0));
});
