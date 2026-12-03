import Section from './Section';

function Contacts({ city }) {
  return (
    <Section id="contacts" title="Контакти">
      <address className="text-slate-700 not-italic">{city}</address>
    </Section>
  );
}

export default Contacts;
