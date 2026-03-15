import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import './index.css';
import BootingScreen from './components/BootingScreen';
import Navbar from './components/Navbar';
import NeuralBackground from './components/NeuralBackground';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Certifications from './sections/Certifications';
import Contact from './sections/Contact';

function App() {
  const [isBooting, setIsBooting] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsBooting(false);
    }, 4000); // 4 seconds boot time
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="app-container">
      <div className="noise-overlay" />
      <AnimatePresence mode="wait">
        {isBooting ? (
          <BootingScreen key="booting" />
        ) : (
          <main key="main-content">
            <NeuralBackground />
            <Navbar />
            <section id="home"><Hero /></section>
            <section id="about"><About /></section>
            <section id="skills"><Skills /></section>
            <section id="projects"><Projects /></section>
            <section id="experience"><Experience /></section>
            <section id="certifications"><Certifications /></section>
            <section id="contact"><Contact /></section>
          </main>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
