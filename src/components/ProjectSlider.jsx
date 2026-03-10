import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Maximize2 } from 'lucide-react';
import MediaModal from './MediaModal';

const AUTOPLAY_DELAY = 15000; // 15 seconds

const projects = [
  {
    id: 1,
    title: 'Existing Now: Mercedes-Benz EQS',
    description:
      'An avant-garde video campaign directed by Ruslan Tolkach. I designed the abstract entity that reacts to the environments approaching the car. A powerful representation of feeling and abstraction.',
    video: 'https://lucamegens.nl/videos/Mercedes-Benz%20Eqs%20-%20Existing%20Now%20(2160P).mp4',
    role: 'Particle Designer / Visual Artist',
  },
  {
    id: 2,
    title: 'Project: Exoplanet',
    description:
      'An interactive, immersive experience showing how life could adapt to extraterrestrial habitats. Driven by a Kinect v2 connected to Unreal Engine 5 for multi-user spatial tracking.',
    video: 'https://lucamegens.nl/videos/Vid%2020240422%20152415.mp4',
    role: 'Creative Technologist / UE5 Dev',
  },
  {
    id: 3,
    title: 'Real-time Audiovisualiser',
    description:
      'A cutting-edge procedural audio-reactive environment built inside Unreal Engine. Translating sound into geometric abstraction in real-time.',
    video: 'https://lucamegens.nl/videos/Unreal%20Engine%20Demo.mp4',
    role: 'Unreal Engine Developer',
  },
];

// Slide left/right — percentage-based so it always matches the card's own width
const variants = {
  enter:  (dir) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0 }),
  center:          { x: 0,                             opacity: 1 },
  exit:   (dir) => ({ x: dir < 0 ? '100%' : '-100%', opacity: 0 }),
};

export default function ProjectSlider() {
  const [currentIndex,  setCurrentIndex]  = useState(0);
  const [direction,     setDirection]     = useState(1);
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [progress,      setProgress]      = useState(0);   // 0–100 for the timer bar
  const intervalRef  = useRef(null);
  const startTimeRef = useRef(Date.now());
  const rafRef       = useRef(null);

  // ── Navigate ──────────────────────────────────────────────
  const goTo = useCallback((index, dir) => {
    setDirection(dir);
    setCurrentIndex(index);
    // Reset timer on manual nav
    startTimeRef.current = Date.now();
    setProgress(0);
  }, []);

  const nextProject = useCallback(() => {
    goTo((currentIndex + 1) % projects.length, 1);
  }, [currentIndex, goTo]);

  const prevProject = useCallback(() => {
    goTo((currentIndex - 1 + projects.length) % projects.length, -1);
  }, [currentIndex, goTo]);

  // ── Auto-advance + progress bar ───────────────────────────
  useEffect(() => {
    startTimeRef.current = Date.now();
    setProgress(0);

    const tick = () => {
      const elapsed = Date.now() - startTimeRef.current;
      const pct = Math.min((elapsed / AUTOPLAY_DELAY) * 100, 100);
      setProgress(pct);
      if (elapsed >= AUTOPLAY_DELAY) {
        setDirection(1);
        setCurrentIndex((prev) => (prev + 1) % projects.length);
        startTimeRef.current = Date.now();
        setProgress(0);
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [currentIndex]);

  const active = projects[currentIndex];

  return (
    <section
      id="work"
      className="relative w-full pointer-events-none py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-6 sm:gap-8 pointer-events-auto">

        {/* ── Section header ── */}
        <div className="flex items-center gap-4 sm:gap-5">
          <div>
            <p className="label-tag mb-2" style={{ fontFamily: "'Inter', sans-serif" }}>
              Selected Work
            </p>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-brand-white uppercase tracking-tight border border-white/7 px-4 sm:px-6 py-2 sm:py-3 bg-black/30 backdrop-blur-md"
              style={{ fontFamily: "'Tenor Sans', serif" }}
            >
              My Works
            </h2>
          </div>
          <div className="hidden sm:block h-[1px] flex-1 max-w-[12rem] bg-brand-gold opacity-50 mt-8" />
        </div>

        {/* ── Slider container — CSS grid overlay keeps height stable during slide ── */}
        <div
          className="w-full overflow-hidden"
          style={{ display: 'grid', gridTemplateColumns: '1fr', gridTemplateRows: '1fr' }}
        >
          <AnimatePresence initial={false} custom={direction} mode="sync">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: 'spring', stiffness: 300, damping: 35, mass: 0.8 }}
              // Both cards share cell [1,1] — they slide over each other without affecting container height
              style={{ gridColumn: '1 / -1', gridRow: '1 / -1', minWidth: 0 }}
              className="flex flex-col md:flex-row w-full"
            >
              {/* Video side */}
              <div
                className="w-full md:w-3/5 relative overflow-hidden flex-shrink-0 cursor-pointer group/video"
                style={{
                  background: '#0d0d0d',
                  // Mobile: 16:9 aspect ratio; desktop: fixed comfortable height
                  aspectRatio: '16/9',
                  height: 'auto',
                  maxHeight: '460px',
                }}
                onClick={() => setSelectedMedia({ type: 'video', src: active.video })}
              >
                <video
                  src={active.video}
                  autoPlay muted loop playsInline
                  className="absolute inset-0 w-full h-full object-cover opacity-75 group-hover/video:opacity-100 transition-opacity duration-700 group-hover/video:scale-105 transform"
                />
                <div
                  className="absolute inset-0 pointer-events-none hidden md:block"
                  style={{ background: 'linear-gradient(to right, rgba(1,1,1,0.7) 0%, rgba(1,1,1,0.15) 45%, transparent 70%)' }}
                />
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-brand-gold via-brand-gold/40 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/video:opacity-100 transition-opacity duration-300 pointer-events-none bg-black/20 backdrop-blur-sm">
                  <div className="p-3 sm:p-4 border border-brand-silver/30" style={{ background: 'rgba(192,192,192,0.05)' }}>
                    <Maximize2 className="w-6 h-6 sm:w-7 sm:h-7 text-brand-silver" />
                  </div>
                </div>
              </div>

              {/* Info side */}
              <div
                className="w-full md:w-2/5 p-6 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-center relative border-t md:border-t-0 md:border-l border-white/7"
                style={{ background: 'rgba(10,10,10,0.9)', backdropFilter: 'blur(12px)', maxHeight: '460px', overflowY: 'auto' }}
              >
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-brand-gold/60 to-transparent" />

                <span className="label-tag mb-4 sm:mb-5 block" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {String(currentIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                </span>

                <h3
                  className="uppercase leading-none mb-4 sm:mb-5 text-brand-white"
                  style={{
                    fontFamily: "'Tenor Sans', serif",
                    fontSize: 'clamp(1.3rem, 2.8vw, 2.6rem)',
                  }}
                >
                  {active.title}
                </h3>

                <div className="w-10 h-[1px] bg-brand-gold mb-4 sm:mb-5 opacity-70" />

                <p
                  className="text-brand-lightgrey text-sm sm:text-[15px] mb-6 leading-relaxed"
                  style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
                >
                  {active.description}
                </p>

                <div className="mt-auto">
                  <span
                    className="inline-block border border-brand-gold/40 text-brand-gold px-3 sm:px-4 py-1.5 text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.25em]"
                    style={{ fontFamily: "'Inter', sans-serif", background: 'rgba(212,167,87,0.04)' }}
                  >
                    {active.role}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── Controls row ── */}
        <div className="flex items-center justify-between">
          {/* Dot indicators with timer progress */}
          <div className="flex items-center gap-3">
            {projects.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i, i > currentIndex ? 1 : -1)}
                aria-label={`Go to project ${i + 1}`}
                className="relative flex items-center"
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px 0' }}
              >
                {/* Track */}
                <div
                  style={{
                    width:      i === currentIndex ? 36 : 8,
                    height:     2,
                    background: 'rgba(192,192,192,0.2)',
                    transition: 'width 0.4s ease',
                    position:   'relative',
                    overflow:   'hidden',
                  }}
                >
                  {/* Fill — shows timer progress on active dot */}
                  <div
                    style={{
                      position:   'absolute',
                      inset:      0,
                      background: '#D4A757',
                      transformOrigin: 'left',
                      transform: i === currentIndex
                        ? `scaleX(${progress / 100})`
                        : 'scaleX(0)',
                      transition: i === currentIndex ? 'none' : 'transform 0.3s',
                    }}
                  />
                </div>
              </button>
            ))}
          </div>

          {/* Arrow buttons */}
          <div className="flex gap-2 sm:gap-3">
            <button
              onClick={prevProject}
              className="border border-white/15 flex items-center justify-center hover:border-brand-silver hover:text-brand-silver transition-all duration-300"
              style={{ width: 46, height: 46, background: 'rgba(1,1,1,0.7)', backdropFilter: 'blur(8px)' }}
              aria-label="Previous project"
            >
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button
              onClick={nextProject}
              className="flex items-center justify-center hover:opacity-80 transition-all duration-300"
              style={{ width: 46, height: 46, background: '#D4A757', color: '#010101' }}
              aria-label="Next project"
            >
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>

      </div>

      <MediaModal media={selectedMedia} onClose={() => setSelectedMedia(null)} />
    </section>
  );
}
