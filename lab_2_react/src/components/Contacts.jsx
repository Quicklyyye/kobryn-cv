import Section from './Section';

function Contacts({ city }) {
  return (
    <Section id="contacts" title="Контакти">
      <address className="text-slate-700 not-italic dark:text-slate-300">{city}</address>
    </Section>
  );
}

export default Contacts;
