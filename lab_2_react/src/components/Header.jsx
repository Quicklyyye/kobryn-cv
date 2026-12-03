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
    <header>
      <h1>{name}</h1>
      <p>{title}</p>
      <nav>
        <ul>
          {sections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`}>{section.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Header;
