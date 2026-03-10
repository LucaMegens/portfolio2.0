import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Hero() {
  const { scrollY } = useScroll();
  const y1      = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacity = useTransform(scrollY, [0, 400],  [1, 0]);

  return (
    <motion.section
      className="w-full h-screen flex flex-col items-center justify-center relative overflow-hidden pt-20"
      style={{ y: y1, opacity }}
    >
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 50% 42%, rgba(192,192,192,0.04) 0%, transparent 70%),' +
            'radial-gradient(ellipse 40% 30% at 20% 80%, rgba(0,31,91,0.1) 0%, transparent 60%)',
        }}
      />

      <div className="z-20 flex flex-col items-center pointer-events-none px-4 w-full">
        {/* Eyebrow */}
        <motion.p
          className="label-tag mb-6 sm:mb-8 tracking-[0.25em] sm:tracking-[0.35em] text-center"
          style={{ fontFamily: "'Inter', sans-serif" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        >
          Portfolio &nbsp;·&nbsp; Iterated Visual Identity
        </motion.p>

        {/* Name — clamp scales smoothly across all breakpoints */}
        <motion.h1
          className="uppercase text-center text-brand-white leading-none tracking-[-0.01em] w-full"
          style={{
            fontFamily: "'Tenor Sans', serif",
            fontSize: 'clamp(2.8rem, 10vw, 9rem)',
          }}
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
        >
          Luca Megens
        </motion.h1>

        {/* Gold rule */}
        <motion.div
          className="mt-6 sm:mt-7 h-[1px] bg-brand-gold"
          initial={{ width: 0 }}
          animate={{ width: '80px' }}
          transition={{ duration: 0.9, ease: 'easeOut', delay: 1.1 }}
        />

        {/* Subtitle */}
        <motion.p
          className="mt-5 sm:mt-7 text-sm sm:text-base md:text-lg text-brand-lightgrey max-w-xs sm:max-w-md md:max-w-xl text-center uppercase tracking-[0.2em] sm:tracking-[0.3em]"
          style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 1.3 }}
        >
          UX, Front-End <span className="text-brand-gold">&</span> Creative Technologist
        </motion.p>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.1, duration: 1 }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2"
        >
          <span
            className="label-tag"
            style={{ fontFamily: "'Inter', sans-serif", letterSpacing: '0.3em' }}
          >
            Scroll
          </span>
          <div className="w-[1px] h-10 sm:h-12 bg-gradient-to-b from-brand-gold to-transparent" />
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
