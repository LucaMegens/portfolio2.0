import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useAnimationControls } from 'framer-motion';

export default function Nav() {
  const [scrolled, setScrolled]   = useState(false);
  const [hidden, setHidden]       = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [mounted, setMounted]     = useState(false);
  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  // Initial entrance animation
  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;

      requestAnimationFrame(() => {
        const currentY = window.scrollY;
        const delta = currentY - lastScrollY.current;

        setScrolled(currentY > 60);

        if (!menuOpen) {
          // Hide when scrolling down past hero area
          if (delta > 8 && currentY > 120) {
            setHidden(true);
          }
          // Show when scrolling up
          else if (delta < -5) {
            setHidden(false);
          }
        }

        lastScrollY.current = currentY;
        ticking.current = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  // Always show nav when menu is open
  useEffect(() => {
    if (menuOpen) setHidden(false);
  }, [menuOpen]);

  const links = ['Work', 'About', 'Contact'];

  // Compute the target Y: entrance from -80, then 0 (visible) or -100% (hidden)
  const getY = () => {
    if (!mounted) return -80;
    return hidden ? '-105%' : 0;
  };

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 sm:px-8 md:px-14 py-5 md:py-6 border-b border-white/7"
        style={{
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          background: scrolled || menuOpen ? 'rgba(1,1,1,0.95)' : 'rgba(1,1,1,0.5)',
          willChange: 'transform',
        }}
        initial={{ y: -80, opacity: 0 }}
        animate={{
          y: getY(),
          opacity: 1,
        }}
        transition={{
          y: {
            type: 'tween',
            duration: mounted ? 0.4 : 0.8,
            ease: [0.16, 1, 0.3, 1],
          },
          opacity: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
          background: { duration: 0.4 },
        }}
      >
        {/* Logo */}
        <span
          className="text-brand-silver tracking-[0.25em] text-[12px] sm:text-[13px] uppercase select-none"
          style={{ fontFamily: "'Tenor Sans', serif" }}
        >
          Luca Megens
        </span>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-10 list-none">
          {links.map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="text-[11px] tracking-[0.22em] uppercase text-brand-lightgrey hover:text-brand-gold transition-colors duration-300"
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400 }}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <a
          href="mailto:mail@lucamegens.nl"
          className="hidden md:block text-[11px] tracking-[0.2em] uppercase bg-brand-gold text-brand-black px-5 py-2.5 hover:opacity-80 transition-opacity duration-300"
          style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
        >
          Get in Touch
        </a>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col justify-center items-center gap-[5px] w-10 h-10 pointer-events-auto"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <motion.span
            className="block h-[1.5px] bg-brand-silver origin-center"
            animate={{ width: menuOpen ? 20 : 20, rotate: menuOpen ? 45 : 0, y: menuOpen ? 6.5 : 0 }}
            transition={{ duration: 0.3 }}
            style={{ width: 20 }}
          />
          <motion.span
            className="block h-[1.5px] bg-brand-silver"
            animate={{ opacity: menuOpen ? 0 : 1, width: menuOpen ? 0 : 14 }}
            transition={{ duration: 0.2 }}
            style={{ width: 14 }}
          />
          <motion.span
            className="block h-[1.5px] bg-brand-silver origin-center"
            animate={{ width: menuOpen ? 20 : 20, rotate: menuOpen ? -45 : 0, y: menuOpen ? -6.5 : 0 }}
            transition={{ duration: 0.3 }}
            style={{ width: 20 }}
          />
        </button>
      </motion.nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-10 md:hidden"
            style={{ background: 'rgba(1,1,1,0.97)', backdropFilter: 'blur(16px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {links.map((item, i) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="text-3xl uppercase tracking-[0.3em] text-brand-white hover:text-brand-gold transition-colors duration-300"
                style={{ fontFamily: "'Tenor Sans', serif" }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 + 0.1 }}
              >
                {item}
              </motion.a>
            ))}
            <motion.a
              href="mailto:mail@lucamegens.nl"
              onClick={() => setMenuOpen(false)}
              className="mt-4 text-[11px] tracking-[0.25em] uppercase bg-brand-gold text-brand-black px-8 py-4"
              style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
            >
              Get in Touch
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
