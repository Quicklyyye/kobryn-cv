const sections = [
  { id: 'about', label: 'Про мене' },
  { id: 'education', label: 'Освіта' },
  { id: 'skills', label: 'Навички' },
  { id: 'projects', label: 'Навчальні проєкти' },
  { id: 'languages', label: 'Мови' },
  { id: 'contacts', label: 'Контакти' },
];

function Header({ name, title }) {
  return (
    <header className="bg-linear-to-br from-indigo-800 via-indigo-700 to-sky-600 text-white">
      <div className="mx-auto max-w-5xl px-4 py-12">
        <p className="mb-2 text-sm font-semibold tracking-[0.2em] text-sky-200 uppercase">Резюме</p>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{name}</h1>
        <p className="mt-2 text-lg text-indigo-100">{title}</p>
        <nav className="mt-8" aria-label="Розділи резюме">
          <ul className="flex flex-wrap gap-2">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="inline-block rounded-full border border-white/40 px-4 py-1.5 text-sm font-medium transition hover:scale-105 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
