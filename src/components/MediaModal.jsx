import React, { useEffect, useCallback, useRef } from 'react';
import ReactDOM from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export default function MediaModal({ media, onClose }) {
  const savedScrollY = useRef(0);

  const handleClose = useCallback(() => {
    onClose();
  }, [onClose]);

  // ── Scroll lock: stop Lenis, lock body, block wheel/touch ──
  useEffect(() => {
    if (!media) return;

    savedScrollY.current = window.scrollY;

    // Stop Lenis smooth scroll
    if (window.__lenis) {
      window.__lenis.stop();
    }

    const html = document.documentElement;
    const body = document.body;

    // Fix body in place to prevent any background scrolling
    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    body.style.position = 'fixed';
    body.style.top = `-${savedScrollY.current}px`;
    body.style.left = '0';
    body.style.right = '0';
    body.style.width = '100%';
    html.style.overscrollBehavior = 'none';

    // Block wheel and touch on the root element
    const blockScroll = (e) => e.preventDefault();
    document.addEventListener('wheel', blockScroll, { passive: false });
    document.addEventListener('touchmove', blockScroll, { passive: false });

    return () => {
      // Restore Lenis
      if (window.__lenis) {
        window.__lenis.start();
      }

      html.style.overflow = '';
      body.style.overflow = '';
      body.style.position = '';
      body.style.top = '';
      body.style.left = '';
      body.style.right = '';
      body.style.width = '';
      html.style.overscrollBehavior = '';

      document.removeEventListener('wheel', blockScroll, { passive: false });
      document.removeEventListener('touchmove', blockScroll, { passive: false });

      window.scrollTo(0, savedScrollY.current);
    };
  }, [media]);

  // ── Escape key ──
  useEffect(() => {
    if (!media) return;
    const onKey = (e) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [media, handleClose]);

  // Render via portal directly into document.body so nothing can sit on top
  const modalContent = (
    <AnimatePresence>
      {media && (
        <motion.div
          key="media-modal-root"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            zIndex: 999999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            isolation: 'isolate',
          }}
        >
          {/* ── Backdrop: click anywhere to close ── */}
          <div
            onClick={handleClose}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              background: 'rgba(1,1,1,0.92)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              cursor: 'pointer',
              zIndex: 1,
            }}
          />

          {/* ── Close button: ALWAYS visible, top-right ── */}
          <motion.button
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.25, delay: 0.15 }}
            onClick={handleClose}
            style={{
              position: 'fixed',
              top: 24,
              right: 24,
              zIndex: 100,
              width: 52,
              height: 52,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(10,10,10,0.9)',
              border: '1px solid rgba(212,167,87,0.4)',
              borderRadius: 0,
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              cursor: 'pointer',
              color: '#D4A757',
              boxShadow: '0 4px 20px rgba(0,0,0,0.6)',
              transition: 'color 0.3s, border-color 0.3s, background 0.3s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(212,167,87,0.15)';
              e.currentTarget.style.borderColor = '#D4A757';
              e.currentTarget.style.color = '#F5F5F5';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(10,10,10,0.9)';
              e.currentTarget.style.borderColor = 'rgba(212,167,87,0.4)';
              e.currentTarget.style.color = '#D4A757';
            }}
            aria-label="Close modal"
          >
            <X size={24} strokeWidth={2} />
          </motion.button>

          {/* ── Media content ── */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 24 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 24 }}
            transition={{ type: 'spring', damping: 28, stiffness: 280, delay: 0.05 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              zIndex: 5,
              maxWidth: '90vw',
              maxHeight: '85vh',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Gold accent line */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 1,
                background: 'linear-gradient(to right, transparent, #D4A757, transparent)',
                pointerEvents: 'none',
                zIndex: 10,
              }}
            />

            {media.type === 'video' ? (
              <video
                src={media.src}
                controls
                autoPlay
                style={{
                  maxWidth: '100%',
                  maxHeight: '85vh',
                  width: 'auto',
                  height: 'auto',
                  display: 'block',
                  border: '1px solid rgba(255,255,255,0.08)',
                  boxShadow: '0 30px 60px -15px rgba(0,0,0,0.9)',
                }}
              />
            ) : (
              <img
                src={media.src}
                alt="Enlarged media"
                style={{
                  maxWidth: '100%',
                  maxHeight: '85vh',
                  width: 'auto',
                  height: 'auto',
                  display: 'block',
                  border: '1px solid rgba(255,255,255,0.08)',
                  boxShadow: '0 30px 60px -15px rgba(0,0,0,0.9)',
                }}
              />
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  // Portal to document.body so it sits above EVERYTHING
  return ReactDOM.createPortal(modalContent, document.body);
}
