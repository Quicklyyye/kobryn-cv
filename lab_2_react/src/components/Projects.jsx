function Projects({ projects }) {
  return (
    <section id="projects">
      <h2>Навчальні проєкти</h2>
      <ol>
        {projects.map((project) => (
          <li key={project.title}>
            <strong>{project.title}.</strong> {project.text}
          </li>
        ))}
      </ol>
    </section>
  );
}

export default Projects;
