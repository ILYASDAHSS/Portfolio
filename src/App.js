import { useState } from 'react';
import Navbar from './components/Navbar';
import Main from './components/Main';
import Project from './components/Project';
import Services from './components/Services';
import AboutMe from './components/About-me';
import './App.css';

function App() {
  const [language, setLanguage] = useState('en');

  const toggleLanguage = () => {
    setLanguage((current) => (current === 'en' ? 'fr' : 'en'));
  };

  return (
    <>
      <Navbar language={language} toggleLanguage={toggleLanguage} />
      <Main language={language} />
      <Project language={language} />
      <Services language={language} />
      <AboutMe language={language} />
    </>
  );
}

export default App;
