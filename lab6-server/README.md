# Лабораторна робота №6 — сервер на Node.js

Варіант 7: фреймворк **Koa**, додаткове поле **phone** (необов'язкове; якщо заповнене — лише `+`, цифри, пробіли, `(`, `)` і `-`).

## Запуск

```bash
npm install
npm start
```

Сайт відкривається за адресою http://localhost:3000. Сервер слухає `0.0.0.0:3000`, тому з іншого пристрою в тій самій мережі сайт доступний за адресою `http://<IP-адреса комп'ютера>:3000`. Зупинка — `Ctrl+C`.

## Структура

```
lab6-server/
├── server.js          # Koa: статичні файли, POST /api/contact, валідація, запис у файл
├── package.json       # скрипт npm start
├── public/            # сайт з попередніх робіт (HTML, CSS, JS)
└── data/              # звернення (поза public/, назовні не віддається)
    └── feedback.jsonl # створюється автоматично, у репозиторій не потрапляє
```

## Перевірка через curl

```bash
curl -i -X POST http://localhost:3000/api/contact \
  -H 'Content-Type: application/json' \
  -d '{"name":"Test User","email":"test@example.com","subject":"Lab 6","message":"Local persistence test","phone":"+380 (67) 123-45-67"}'
```

Коректний запит повертає `201 Created`, некоректний — `400 Bad Request`, тіло понад 10 КБ — `413`.
Адреса http://localhost:3000/data/feedback.jsonl повертає `404 Not Found`.
