function Education({ education }) {
  return (
    <section id="education">
      <h2>Освіта</h2>
      <article>
        <h3>
          <a href={education.url} target="_blank" rel="noopener noreferrer">
            {education.university}
          </a>
        </h3>
        <p>{education.specialty}</p>
        <h4>Дисципліни, які вивчаю зараз</h4>
        <ul>
          {education.courses.map((course) => (
            <li key={course}>{course}</li>
          ))}
        </ul>
      </article>
    </section>
  );
}

export default Education;
