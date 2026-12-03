import { useEffect, useRef, useState } from 'react';
import Header from './components/Header';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Languages from './components/Languages';
import Contacts from './components/Contacts';
import Reviews from './components/Reviews';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import { person, about, education, skills, projects, languages } from './data/cv';

// Денна тема з 07:00 до 21:00, нічна — в усі інші години
function themeByTime(date = new Date()) {
  const hour = date.getHours();
  return hour >= 7 && hour < 21 ? 'light' : 'dark';
}

function App() {
  // Початкове значення одразу за часом, щоб уночі сторінка не блимала світлою темою
  const [theme, setTheme] = useState(() => themeByTime());
  const chosenByHand = useRef(false); // true після натискання кнопки — годинник більше не втручається

  // Під час завантаження ставимо тему за часом і щохвилини перевіряємо годинник
  useEffect(() => {
    const updateByClock = () => {
      if (!chosenByHand.current) setTheme(themeByTime());
    };
    updateByClock();
    const intervalId = setInterval(updateByClock, 60 * 1000);
    return () => clearInterval(intervalId);
  }, []);

  const toggleTheme = () => {
    chosenByHand.current = true;
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-100 font-sans text-slate-800 antialiased transition-colors dark:bg-slate-950 dark:text-slate-200">
        <Header name={person.name} title={person.title} theme={theme} onToggleTheme={toggleTheme} />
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
          <div className="md:col-span-3">
            <Reviews />
          </div>
        </main>
        <Footer name={person.name} />
        <ContactForm />
      </div>
    </div>
  );
}

export default App;
