const year = new Date().getFullYear();

function Footer({ name }) {
  return (
    <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-500">
      <p>
        &copy; {year} {name}. Навчальний проєкт з дисципліни «Технології вебпрограмування».
      </p>
    </footer>
  );
}

export default Footer;
