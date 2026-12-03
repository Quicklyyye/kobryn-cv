import Section from './Section';

function Projects({ projects }) {
  return (
    <Section id="projects" title="Навчальні проєкти">
      <ol className="space-y-1">
        {projects.map((project, index) => (
          <li
            key={project.title}
            className="flex gap-4 rounded-xl p-3 transition hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-indigo-600 text-sm font-bold text-white">
              {index + 1}
            </span>
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">{project.title}</h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{project.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export default Projects;
