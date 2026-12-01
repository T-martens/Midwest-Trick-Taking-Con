import React from 'react';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Activities from './components/Activities/Activities';
import Details from './components/Details/Details';
import Hotel from './components/Hotel/Hotel';
import Footer from './components/Footer/Footer';

const App: React.FC = () => (
  <>
    <Header />
    <main>
      <Hero />
      <Activities />
      <Details />
      <Hotel />
    </main>
    <Footer />
  </>
);

export default App;
