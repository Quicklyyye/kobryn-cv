const year = new Date().getFullYear();

function Footer({ name }) {
  return (
    <footer>
      <p>
        &copy; {year} {name}. Навчальний проєкт з дисципліни «Технології вебпрограмування».
      </p>
    </footer>
  );
}

export default Footer;
