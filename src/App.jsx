import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import Cursor from './components/Cursor';
import Scene3D from './components/Scene3D';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Startup from './components/Startup';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Achievements from './components/Achievements';
import AdBanner from './components/AdBanner';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import './App.css';

const SECTION_IDS = ['hero', 'about', 'skills', 'startup', 'projects', 'contact', 'achievements'];

function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      const progress = total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0;
      setScrollProgress(progress);

      const mid = window.scrollY + window.innerHeight * 0.45;
      let current = 0;
      SECTION_IDS.forEach((id, idx) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= mid) {
          current = idx;
        }
      });
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <div className="App">
      <Scene3D
        scrollProgress={scrollProgress}
        activeSection={activeSection}
        autoOrbit={true}
      />
      <Cursor />
      <ScrollProgress />
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />
      <main className="main-3d-overlay">
        <Hero />
        <About />
        <Skills />
        <Startup />
        <Projects />
        <Contact />
        <Achievements />
      </main>
      <AdBanner />
      <Footer />
      <Chatbot />
    </div>
  );
}

export default App;
