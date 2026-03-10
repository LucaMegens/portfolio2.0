import React from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section
      id="contact"
      className="w-full relative flex flex-col pointer-events-none"
      style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
    >
      {/* Main content */}
      <div className="flex-1 flex items-center justify-center py-20 sm:py-24 md:py-32 px-4 sm:px-6">
        <motion.div
          className="text-center z-10 pointer-events-auto w-full max-w-2xl"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          {/* Label */}
          <div className="flex items-center justify-center gap-3 mb-6 sm:mb-8">
            <div className="h-[1px] w-8 sm:w-12 bg-brand-gold opacity-50" />
            <span className="label-tag" style={{ fontFamily: "'Inter', sans-serif" }}>
              Get in Touch
            </span>
            <div className="h-[1px] w-8 sm:w-12 bg-brand-gold opacity-50" />
          </div>

          <h2
            className="uppercase tracking-tight mb-5 sm:mb-6 text-brand-white leading-none"
            style={{
              fontFamily: "'Tenor Sans', serif",
              fontSize: 'clamp(2.2rem, 8vw, 6rem)',
            }}
          >
            Let's Work{' '}
            <span className="text-brand-silver" style={{ fontStyle: 'italic' }}>
              Together
            </span>
          </h2>

          <div className="w-12 sm:w-16 h-[1px] bg-brand-gold mx-auto mb-6 sm:mb-8 opacity-60" />

          <p
            className="text-base sm:text-lg text-brand-lightgrey mb-10 sm:mb-12 leading-relaxed"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
          >
            Currently open for new opportunities. Whether you have a question or
            just want to say hi, I'll try my best to get back to you.
          </p>

          <a
            href="mailto:mail@lucamegens.nl"
            className="inline-block font-medium uppercase tracking-[0.2em] sm:tracking-[0.25em] px-6 sm:px-10 py-4 sm:py-5 transition-all duration-300 hover:opacity-80 break-all sm:break-normal"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 'clamp(0.65rem, 2.5vw, 0.8rem)',
              background: '#D4A757',
              color: '#010101',
            }}
          >
            mail@lucamegens.nl
          </a>
        </motion.div>
      </div>

      {/* Footer — normal flow, never absolute */}
      <div
        className="w-full flex flex-col items-center justify-center gap-4 py-8 sm:py-10 px-4 pointer-events-auto"
        style={{
          borderTop: '1px solid rgba(255,255,255,0.07)',
          fontFamily: "'Inter', sans-serif",
        }}
      >
        <div className="flex flex-wrap justify-center gap-6 sm:gap-8 text-[11px] tracking-[0.22em] uppercase text-brand-lightgrey">
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-brand-gold transition-colors duration-300">
            LinkedIn
          </a>
          <a href="mailto:mail@lucamegens.nl" className="hover:text-brand-gold transition-colors duration-300">
            Email
          </a>
          <a href="tel:+31643955548" className="hover:text-brand-gold transition-colors duration-300">
            Phone
          </a>
        </div>
        <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.2)' }}>
          Designed and developed by Luca Megens — 2025
        </p>
      </div>
    </section>
  );
}
