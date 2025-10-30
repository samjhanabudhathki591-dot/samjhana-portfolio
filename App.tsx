import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Achievements from './components/Achievements';
import Portfolio from './components/Portfolio';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-[#0F172A] text-[#F8FAFC] font-sans leading-relaxed tracking-wide">
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Achievements />
        <Portfolio />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;