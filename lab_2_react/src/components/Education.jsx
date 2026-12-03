import Section from './Section';

function Education({ education }) {
  return (
    <Section id="education" title="Освіта">
      <article>
        <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
          <a
            href={education.url}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-indigo-300 decoration-2 underline-offset-4 transition hover:text-indigo-700 hover:decoration-indigo-600 dark:decoration-indigo-500 dark:hover:text-indigo-300"
          >
            {education.university}
          </a>
        </h3>
        <p className="mt-2 text-slate-600 dark:text-slate-400">{education.specialty}</p>
        <h4 className="mt-5 mb-3 text-sm font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
          Дисципліни, які вивчаю зараз
        </h4>
        <ul className="flex flex-wrap gap-2">
          {education.courses.map((course) => (
            <li
              key={course}
              className="rounded-full bg-indigo-50 px-3 py-1 text-sm text-indigo-700 ring-1 ring-indigo-200 transition hover:bg-indigo-100 dark:bg-indigo-950 dark:text-indigo-200 dark:ring-indigo-800 dark:hover:bg-indigo-900"
            >
              {course}
            </li>
          ))}
        </ul>
      </article>
    </Section>
  );
}

export default Education;
