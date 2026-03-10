import React, { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import CustomCursor from './components/CustomCursor';
import Nav from './components/Nav';
import Hero from './components/Hero';
import ProjectSlider from './components/ProjectSlider';
import About from './components/About';
import Contact from './components/Contact';
import ParticleBackground from './components/ParticleBackground';

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
    });

    // Expose lenis globally so MediaModal can stop/start it
    window.__lenis = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    return () => {
      window.__lenis = null;
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative w-full min-h-screen bg-brand-black text-brand-white overflow-hidden selection:bg-brand-gold selection:text-brand-black">
      <CustomCursor />
      <ParticleBackground />
      <Nav />

      <main className="relative z-10 w-full flex flex-col items-center">
        <div className="w-full">
          <Hero />
        </div>
        <div className="w-full">
          <ProjectSlider />
        </div>
        <div className="w-full">
          <About />
        </div>
        <div className="w-full">
          <Contact />
        </div>
      </main>
    </div>
  );
}

export default App;
