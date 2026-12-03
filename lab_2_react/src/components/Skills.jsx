function Skills({ skills }) {
  return (
    <section id="skills">
      <h2>Навички</h2>
      <dl>
        {skills.map((skill) => (
          <div key={skill.area}>
            <dt>{skill.area}</dt>
            <dd>{skill.details}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default Skills;
