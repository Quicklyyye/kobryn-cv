import Header from './components/Header';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Languages from './components/Languages';
import Contacts from './components/Contacts';
import Footer from './components/Footer';
import { person, about, education, skills, projects, languages } from './data/cv';

function App() {
  return (
    <div>
      <Header name={person.name} title={person.title} />
      <main>
        <About text={about} />
        <Education education={education} />
        <Skills skills={skills} />
        <Projects projects={projects} />
        <Languages languages={languages} />
        <Contacts city={person.city} />
      </main>
      <Footer name={person.name} />
    </div>
  );
}

export default App;
