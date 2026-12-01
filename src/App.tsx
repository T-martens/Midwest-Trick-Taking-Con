import React from 'react';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Activities from './components/Activities/Activities';
import Details from './components/Details/Details';
import Hotel from './components/Hotel/Hotel';

const App: React.FC = () => (
  <>
    <Header />
    <main>
      <Hero />
      <Activities />
      <Details />
      <Hotel />
    </main>
    <footer className="Footer">
      <div className="Footer-inner container">
        <p className="Footer-signoff">See you at the table.</p>
        <p className="Footer-from">The Midwest Trick Taking Con crew, Minneapolis, July 2027</p>
      </div>
    </footer>
  </>
);

export default App;
