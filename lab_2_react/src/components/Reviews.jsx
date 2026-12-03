import { useEffect, useState } from 'react';
import Section from './Section';
import { VARIANT } from '../config';

function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | ok | error

  useEffect(() => {
    const controller = new AbortController();

    async function loadReviews() {
      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`,
          { signal: controller.signal },
        );
        if (!response.ok) {
          throw new Error(`Сервер відповів кодом ${response.status}`);
        }
        const data = await response.json();
        setReviews(data); // зберігаємо в тому порядку, в якому прийшли
        setStatus('ok');
      } catch (error) {
        if (error.name === 'AbortError') return; // компонент прибрали зі сторінки
        console.error('Помилка завантаження відгуків:', error);
        setStatus('error');
      }
    }

    loadReviews();
    return () => controller.abort();
  }, []); // порожній масив: запит лише один раз, після монтування

  return (
    <Section id="reviews" title="Відгуки">
      <p className="mb-1 text-sm text-slate-500 dark:text-slate-400">
        Навчальні дані: коментарі завантажуються з сервісу JSONPlaceholder (варіант {VARIANT}).
      </p>
      <p className="mb-4 text-sm text-slate-500 dark:text-slate-400" role="status">
        {status === 'loading' && 'Завантаження відгуків…'}
        {status === 'ok' && `Отримано відгуків: ${reviews.length}`}
        {status === 'error' && 'Не вдалося завантажити відгуки. Оновіть сторінку пізніше.'}
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review) => (
          <article
            key={review.id}
            className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200 transition hover:ring-indigo-300 dark:bg-slate-800/60 dark:ring-slate-700 dark:hover:ring-indigo-500"
          >
            <h3 className="font-semibold text-slate-900 first-letter:uppercase dark:text-slate-100">{review.name}</h3>
            <p className="mt-1 text-xs text-indigo-600 dark:text-indigo-300">{review.email}</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{review.body}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}

export default Reviews;
