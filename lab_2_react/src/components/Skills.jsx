import Section from './Section';

function Skills({ skills }) {
  return (
    <Section id="skills" title="Навички">
      <dl className="space-y-4">
        {skills.map((skill) => (
          <div key={skill.area} className="border-l-4 border-sky-400 pl-3">
            <dt className="font-semibold text-slate-900 dark:text-slate-100">{skill.area}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{skill.details}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

export default Skills;
