// Спільна картка для всіх розділів резюме: заголовок + вміст (children).
function Section({ id, title, children }) {
  return (
    <section
      id={id}
      className="scroll-mt-6 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg target:ring-2 target:ring-indigo-500 dark:bg-slate-900 dark:ring-slate-800 dark:shadow-none"
    >
      <h2 className="mb-4 flex items-center gap-3 text-lg font-bold tracking-wide text-indigo-700 uppercase dark:text-indigo-300">
        <span className="h-6 w-1.5 rounded-full bg-linear-to-b from-indigo-500 to-sky-400" aria-hidden="true" />
        {title}
      </h2>
      {children}
    </section>
  );
}

export default Section;
