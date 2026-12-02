import React from 'react';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Activities from './components/Activities/Activities';
import About from './components/About/About';
import Hotel from './components/Hotel/Hotel';
import Footer from './components/Footer/Footer';

const App: React.FC = () => (
  <>
    <Header />
    <main>
      <Hero />
      <About />
      <Activities />
      <Hotel />
    </main>
    <Footer />
  </>
);

export default App;
