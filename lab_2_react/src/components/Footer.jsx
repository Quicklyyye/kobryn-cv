import { useEffect, useState } from 'react';

const year = new Date().getFullYear();
const STORAGE_KEY = 'systemInfo';

function readSystemInfo() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null; // сховище недоступне або там не JSON
  }
}

function Footer({ name }) {
  const [systemInfo, setSystemInfo] = useState(null);

  // Один раз після монтування: зчитуємо дані браузера, зберігаємо в localStorage,
  // потім беремо їх уже з localStorage і кладемо у стан
  useEffect(() => {
    const info = {
      userAgent: navigator.userAgent,
      platform: navigator.platform || 'невідомо',
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(info));
    } catch {
      // приватний режим або заблоковане сховище — просто покажемо зчитане
    }
    setSystemInfo(readSystemInfo() ?? info);
  }, []);

  return (
    <footer className="border-t border-slate-200 py-8 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
      <div className="mx-auto max-w-5xl px-4">
        <h2 className="mb-3 font-semibold text-slate-700 dark:text-slate-200">Дані з localStorage</h2>
        {systemInfo ? (
          <dl className="mb-6 grid gap-x-6 gap-y-1 sm:grid-cols-[12rem_1fr]">
            <dt className="font-medium text-slate-700 dark:text-slate-300">Рядок User-Agent</dt>
            <dd className="break-all">{systemInfo.userAgent}</dd>
            <dt className="font-medium text-slate-700 dark:text-slate-300">Платформа</dt>
            <dd>{systemInfo.platform}</dd>
          </dl>
        ) : (
          <p className="mb-6">Зчитування…</p>
        )}
        <p className="text-center">
          &copy; {year} {name}. Навчальний проєкт з дисципліни «Технології вебпрограмування».
        </p>
      </div>
    </footer>
  );
}

export default Footer;
