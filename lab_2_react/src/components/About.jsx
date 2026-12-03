import Section from './Section';

function About({ text }) {
  return (
    <Section id="about" title="Про мене">
      <p className="leading-relaxed text-slate-700">{text}</p>
    </Section>
  );
}

export default About;
