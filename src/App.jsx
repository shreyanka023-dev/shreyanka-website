import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import NeuralBackground from './components/NeuralBackground';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Interests from './components/Interests';
import Objective from './components/Objective';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    
    const handleScrollObserver = () => {
      const scrollPosition = window.scrollY + 200;

      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          setActiveSection(sectionId);
        }
      });
    };

    window.addEventListener('scroll', handleScrollObserver);
    return () => window.removeEventListener('scroll', handleScrollObserver);
  }, []);

  return (
    <div className="app-container">
      {/* Interactive AI Particle Mesh Canvas */}
      <NeuralBackground />

      {/* Ambient Lighting Orbs for Deep Futuristic Atmosphere */}
      <div className="bg-ambient-orb orb-top-left" aria-hidden="true" />
      <div className="bg-ambient-orb orb-top-right" aria-hidden="true" />
      <div className="bg-ambient-orb orb-middle-left" aria-hidden="true" />
      <div className="bg-ambient-orb orb-bottom-right" aria-hidden="true" />

      {/* Header & Sticky Navbar */}
      <Navbar activeSection={activeSection} />

      {/* Main Content Sections */}
      <main className="main-content">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Interests />
        <Objective />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
