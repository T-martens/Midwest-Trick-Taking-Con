import React, { useEffect } from 'react';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Activities from './components/Activities/Activities';
import Schedule from './components/Schedule/Schedule';
import About from './components/About/About';
import Hotel from './components/Hotel/Hotel';
import Faq from './components/Faq/Faq';
import Sponsors from './components/Sponsors/Sponsors';
import Footer from './components/Footer/Footer';

const App: React.FC = () => {
  // The browser looks for the #section before React has rendered it, so a shared
  // link like /#travel would otherwise open at the top.
  useEffect(() => {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Activities />
        <Schedule />
        <Hotel />
        <Faq />
        <Sponsors />
      </main>
      <Footer />
    </>
  );
};

export default App;
