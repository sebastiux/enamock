// src/App.tsx
import React, { useEffect } from 'react';
import Header from './components/layout/Header';
import AgeVerification from './components/common/AgeVerification';
import HeroSection from './components/sections/HeroSection';
import WineCollection from './components/sections/WineCollection';
import ProcessSection from './components/sections/ProcessSection';
import ReserveSection from './components/sections/ReserveSection';
import WinePairingSection from './components/sections/WinePairingSection';
import WineExperienceSection from './components/sections/WineExperienceSection';
import AwardsSection from './components/sections/AwardsSection';
//import CocktailSection from './components/sections/CocktailSection';
import Footer from './components/layout/Footer';
import './App.scss';

function App() {
  useEffect(() => {
    // Smooth scroll behavior
    const handleSmoothScroll = (e: MouseEvent) => {
      const target = e.target as HTMLAnchorElement;
      if (target.tagName === 'A' && target.getAttribute('href')?.startsWith('#')) {
        e.preventDefault();
        const id = target.getAttribute('href')?.slice(1);
        if (id) {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    document.addEventListener('click', handleSmoothScroll);
    return () => document.removeEventListener('click', handleSmoothScroll);
  }, []);

  return (
    <div className="App">
      <AgeVerification />
      <Header />
      <main>
        <HeroSection />
        <section id="wines">
          <WineCollection />
        </section>
         <section id="reserve">
          <ReserveSection />
        <section id="process">
          <ProcessSection />
        </section>
       
        </section>
        <section id="pairings">
          <WinePairingSection />
        </section>
        <section id="experience">
          <WineExperienceSection />
        </section>
        <section id="awards">
          <AwardsSection />
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;