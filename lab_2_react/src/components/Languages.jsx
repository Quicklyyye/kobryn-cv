import Section from './Section';

function Languages({ languages }) {
  return (
    <Section id="languages" title="Мови">
      <ul className="space-y-2">
        {languages.map((language) => (
          <li key={language} className="flex items-start gap-2 text-slate-700 dark:text-slate-300">
            <span className="mt-2 size-2 shrink-0 rounded-full bg-sky-500" aria-hidden="true" />
            {language}
          </li>
        ))}
      </ul>
    </Section>
  );
}

export default Languages;
