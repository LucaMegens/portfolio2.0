import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import MediaModal from './MediaModal';

const skills = ['Unreal Engine 5', 'React / VueJS', 'UX/UI', 'TouchDesigner', 'HTML/CSS/JS', 'Adobe CC'];

export default function About() {
  const [selectedMedia, setSelectedMedia] = useState(null);

  return (
    <section
      id="about"
      className="w-full relative py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12 pointer-events-none"
      style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-center pointer-events-auto">

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9 }}
        >
          <div className="flex items-center gap-3 mb-5 sm:mb-6">
            <span className="label-tag" style={{ fontFamily: "'Inter', sans-serif" }}>
              Expertise
            </span>
            <div className="h-[1px] w-10 bg-brand-gold opacity-50" />
          </div>

          <h2
            className="uppercase mb-6 sm:mb-8 leading-tight text-brand-white"
            style={{
              fontFamily: "'Tenor Sans', serif",
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            }}
          >
            Creative <br />
            <span className="text-brand-silver">Technologist</span>
          </h2>

          <p
            className="text-brand-lightgrey text-sm sm:text-[15px] mb-4 sm:mb-5 leading-relaxed"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
          >
            In my creative technology projects I strive to create awareness to societal problems
            through abstract visualizations and interactions. By making innovative use of
            interaction, I invite people to engage and think about the subject at hand. Resulting
            in a powerful experience that will change the way people think.
          </p>
          <p
            className="text-brand-lightgrey text-sm sm:text-[15px] mb-8 sm:mb-10 leading-relaxed"
            style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300 }}
          >
            To implement interactivity I use Unreal Engine 5, TouchDesigner, Processing and
            Arduino. Besides interaction, I am also knowledgeable about 3D content creation using
            After Effects, Premiere Pro, Blender and UE5.
          </p>

          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-3 sm:px-4 py-1.5 sm:py-2 text-[10px] sm:text-[11px] uppercase tracking-[0.15em] sm:tracking-[0.18em] text-brand-silver border border-white/10 hover:border-brand-gold/40 hover:text-brand-gold transition-colors duration-300"
                style={{ fontFamily: "'Inter', sans-serif", background: 'rgba(255,255,255,0.02)' }}
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Image panel */}
        <motion.div
          className="relative w-full overflow-hidden cursor-pointer group"
          style={{
            background: '#0d0d0d',
            border: '1px solid rgba(255,255,255,0.07)',
            // Fluid height: shorter on mobile, taller on desktop
            height: 'clamp(280px, 50vw, 600px)',
          }}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, delay: 0.15 }}
          onClick={() =>
            setSelectedMedia({ type: 'image', src: 'https://lucamegens.nl/img/CV%20-%20Nederlands%202.0.png' })
          }
        >
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-brand-gold via-brand-gold/40 to-transparent z-20" />
          <div
            className="absolute inset-0 z-10 pointer-events-none"
            style={{ background: 'rgba(0,31,91,0.06)', mixBlendMode: 'overlay' }}
          />
          <img
            src="https://lucamegens.nl/img/CV%20-%20Nederlands%202.0.png"
            alt="Luca Megens Profile"
            className="w-full h-full object-cover filter grayscale contrast-110 group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
          />
          <div
            className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-20"
            style={{ background: 'rgba(1,1,1,0.3)', backdropFilter: 'blur(4px)' }}
          >
            <div className="p-3 sm:p-4 border border-brand-silver/30" style={{ background: 'rgba(192,192,192,0.05)' }}>
              <Maximize2 className="w-6 h-6 sm:w-8 sm:h-8 text-brand-silver" />
            </div>
          </div>
        </motion.div>

      </div>

      <MediaModal media={selectedMedia} onClose={() => setSelectedMedia(null)} />
    </section>
  );
}
