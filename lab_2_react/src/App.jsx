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
    <div className="min-h-screen bg-slate-100 font-sans text-slate-800 antialiased">
      <Header name={person.name} title={person.title} />
      <main className="mx-auto grid max-w-5xl gap-6 px-4 py-10 md:grid-cols-3">
        <div className="md:col-span-3">
          <About text={about} />
        </div>
        <div className="flex flex-col gap-6 md:col-span-2">
          <Education education={education} />
          <Projects projects={projects} />
        </div>
        <div className="flex flex-col gap-6">
          <Skills skills={skills} />
          <Languages languages={languages} />
          <Contacts city={person.city} />
        </div>
      </main>
      <Footer name={person.name} />
    </div>
  );
}

export default App;
