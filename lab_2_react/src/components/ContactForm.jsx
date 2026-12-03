import { useEffect, useState } from 'react';
import { FEEDBACK_DELAY_MS, FORMSPREE_ENDPOINT } from '../config';

const SHOWN_KEY = 'feedbackShown';

function wasShownThisSession() {
  try {
    return sessionStorage.getItem(SHOWN_KEY) === '1';
  } catch {
    return false;
  }
}

function markShown() {
  try {
    sessionStorage.setItem(SHOWN_KEY, '1');
  } catch {
    // сховище недоступне — нічого страшного
  }
}

const inputClass =
  'w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-normal text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:ring-indigo-900';

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);

  // Через 1 хвилину відкриваємо вікно, але лише якщо в цьому сеансі його ще не показували
  useEffect(() => {
    if (wasShownThisSession()) return undefined;

    const timerId = setTimeout(() => {
      setIsOpen(true);
      markShown();
    }, FEEDBACK_DELAY_MS);

    return () => clearTimeout(timerId); // прибираємо таймер, якщо компонент зникне раніше
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="fixed right-5 bottom-5 z-40 rounded-full bg-indigo-600 px-5 py-3 font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
      >
        Написати мені
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-900/60 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="feedback-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700"
          >
            <form action={FORMSPREE_ENDPOINT} method="POST" className="grid gap-3">
              <h2 id="feedback-title" className="text-xl font-bold text-indigo-700 dark:text-indigo-300">
                Зворотний зв'язок
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Залиште повідомлення, і я відповім на вашу пошту.
              </p>
              <input type="hidden" name="_subject" value="Повідомлення з сайту-резюме (React)" />
              <label className="grid gap-1 font-medium">
                Ім'я
                <input type="text" name="name" autoComplete="name" required className={inputClass} />
              </label>
              <label className="grid gap-1 font-medium">
                Email
                <input type="email" name="email" autoComplete="email" required className={inputClass} />
              </label>
              <label className="grid gap-1 font-medium">
                Номер телефону
                <input
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  placeholder="+380 XX XXX XX XX"
                  pattern="[0-9+()\- ]{7,20}"
                  className={inputClass}
                />
              </label>
              <label className="grid gap-1 font-medium">
                Повідомлення
                <textarea name="message" rows={4} required className={inputClass} />
              </label>
              <div className="mt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg px-4 py-2 font-semibold text-indigo-700 ring-1 ring-indigo-300 transition hover:bg-indigo-50 dark:text-indigo-300 dark:ring-indigo-700 dark:hover:bg-slate-800"
                >
                  Закрити
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white transition hover:bg-indigo-700"
                >
                  Надіслати
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default ContactForm;
