import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TerminalPreview from './components/TerminalPreview';
import Features from './components/Features';
import Architecture from './components/Architecture';
import OpenSource from './components/OpenSource';
import CTA from './components/CTA';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';

function App() {
  const [loaded, setLoaded] = useState(false);
  const [shaking, setShaking] = useState(false);

  useEffect(() => {
    const sequence = ['d', 'r', 'a', 'c', 'a', 'r', 'y', 's'];
    let currentIndex = 0;

    const handleKeyDown = (e) => {
      if (e.key.toLowerCase() === sequence[currentIndex]) {
        currentIndex++;
        if (currentIndex === sequence.length) {
          // Trigger easter egg
          setShaking(true);
          setTimeout(() => setShaking(false), 1500);
          currentIndex = 0;
        }
      } else {
        currentIndex = 0;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
      <div className={`page ${shaking ? 'screen-shake' : ''}`}>
        <Navbar />
        <Hero />
        <TerminalPreview />
        <Features />
        <Architecture />
        <OpenSource />
        <CTA />
        <Footer />
      </div>
    </>
  );
}

export default App;
