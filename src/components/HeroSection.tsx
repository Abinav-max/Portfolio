import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import watermarkImg from '../assets/watermark.png';
import heroImg from '../assets/hero.jpg';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.2,
    },
  },
};

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 18, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const navItems = [
  { name: 'ABOUT', href: '#about' },
  { name: 'PROJECTS', href: '#work' },
  { name: 'SKILLS', href: '#skills' },
  { name: 'EXPERIENCE', href: '#experience' },
  { name: 'CERTIFICATIONS', href: '#certifications' },
  { name: 'CONTACT', href: '#contact' },
];

export const HeroSection: React.FC = () => {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-black text-[#E8DFD8] font-sans selection:bg-[#1B4332] selection:text-[#F7E7C4]">
      
      {/* ================= 1. AMBIENT BACKGROUND GLOWS ================= */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[42rem] h-[42rem] bg-[#D4AF37]/[0.08] rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[28rem] h-[28rem] bg-[#1B4332]/[0.08] rounded-full blur-[180px] pointer-events-none" />

      {/* ================= 2. SEAMLESS BLENDED CENTER HERO PORTRAIT ================= */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-[88vh] max-h-[850px] aspect-[3/4] sm:aspect-[4/5] flex items-center justify-center"
          style={{
            maskImage:
              'radial-gradient(ellipse 65% 75% at 50% 48%, black 35%, rgba(0,0,0,0.85) 55%, rgba(0,0,0,0.2) 75%, transparent 96%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 65% 75% at 50% 48%, black 35%, rgba(0,0,0,0.85) 55%, rgba(0,0,0,0.2) 75%, transparent 96%)',
          }}
        >
          {/* Subtle Studio Backlight Glow */}
          <div className="absolute -inset-10 bg-[radial-gradient(circle_at_50%_40%,rgba(212,175,55,0.2)_0%,transparent_65%)] blur-3xl pointer-events-none" />

          {/* Centered Portrait Image */}
          <img
            src={heroImg}
            alt="Abinav"
            className="w-full h-full object-cover object-top filter brightness-[0.97] contrast-[1.04]"
          />

          {/* 4-Way Smooth Feathering Gradients for 100% Seamless Dark Background Integration */}
          <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black via-black/80 to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black via-black/90 to-transparent pointer-events-none" />
          <div className="absolute inset-y-0 left-0 w-36 bg-gradient-to-r from-black via-black/80 to-transparent pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-36 bg-gradient-to-l from-black via-black/80 to-transparent pointer-events-none" />
        </motion.div>
      </div>

      {/* ================= 3. ANIMATED WATERMARK EMBLEM ================= */}
      <div className="absolute bottom-6 right-6 lg:bottom-10 lg:right-12 pointer-events-none flex items-center justify-center z-20">
        <div className="relative flex items-center justify-center">
          <div className="absolute w-32 h-32 bg-black/85 rounded-full blur-xl" />

          <motion.div
            animate={{
              y: [-3, 3, -3],
              scale: [1, 1.03, 1],
            }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="relative flex items-center justify-center"
          >
            <img
              src={watermarkImg}
              alt="Insignia"
              className="w-24 h-24 lg:w-28 lg:h-28 object-contain drop-shadow-[0_0_15px_rgba(212,175,55,0.25)]"
            />
          </motion.div>
        </div>
      </div>

      {/* ================= 4. CONTENT OVERLAY LAYER ================= */}
      <div className="relative z-10 flex flex-col justify-between h-full w-full px-6 sm:px-12 lg:px-16 pt-6 pb-8 pointer-events-none">
        
        {/* Navigation Bar */}
        <header className="relative flex items-center justify-between w-full pointer-events-auto">
          <a
            href="#"
            className="flex items-center space-x-2.5 group cursor-pointer"
          >
            <img
              src={watermarkImg}
              alt="Logo"
              className="w-7 h-7 sm:w-8 sm:h-8 object-contain drop-shadow-[0_0_10px_rgba(212,175,55,0.4)] group-hover:scale-110 transition-transform duration-300"
            />
            <span
              className="text-xs sm:text-sm font-semibold tracking-[0.35em] uppercase text-[#EAD8C7] group-hover:text-[#FFF5EB] transition-colors"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              ABINAV
            </span>
          </a>

          {/* Navigation Links */}
          <nav
            className="hidden md:flex items-center space-x-8 lg:space-x-10 text-[11px] tracking-[0.28em] font-light uppercase text-[#C4B5A5] absolute left-1/2 -translate-x-1/2"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="relative group py-1 transition-colors duration-300 hover:text-[#FFF5EB]"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#D4AF37]/50 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Right Action */}
          <a
            href="#contact"
            className="group flex items-center space-x-2 text-[11px] tracking-[0.24em] font-light uppercase py-2 px-4 border border-[#8C6D4F]/50 hover:border-[#D4AF37] text-[#EAD8C7] transition-all duration-300 backdrop-blur-sm ml-auto md:ml-0"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            <span>LET&apos;S TALK</span>
            <span className="transform transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-xs">
              ↗
            </span>
          </a>
        </header>

        {/* Main Hero Row (Left Headline, Open Center, Right Quote) */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center w-full pt-4 pb-2 my-auto">
          
          {/* LEFT: Headline & CTAs (5 Columns) */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-5 max-w-sm sm:max-w-md md:max-w-lg lg:max-w-none pointer-events-auto z-20"
          >
            {/* Massive Condensed Headline */}
            <motion.div variants={fadeUpVariants} className="relative mb-3.5 select-none">
              <h1
                className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.4rem] xl:text-[6.2rem] tracking-tight uppercase leading-[0.85]"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {/* Line 1: I BUILD */}
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#D5CBC0] to-[#605448] drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]">
                  I BUILD
                </span>

                {/* Line 2: INTELLIGENT */}
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#C99E5D] to-[#543B1A] drop-shadow-[0_8px_25px_rgba(201,158,93,0.35)]">
                  INTELLIGENT
                </span>

                {/* Line 3: AI SYSTEMS */}
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#DFBE8A] via-[#9B7640] to-[#342410] drop-shadow-[0_10px_30px_rgba(155,118,64,0.4)]">
                  AI SYSTEMS
                </span>
              </h1>
            </motion.div>

            {/* Subtitle Technologies */}
            <motion.div variants={fadeUpVariants} className="mb-4">
              <p
                className="text-[10px] sm:text-[11px] md:text-xs font-normal tracking-[0.28em] uppercase text-[#C4B29E]"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                AI &amp; ML RESEARCHER <span className="text-[#8C6D4F] mx-1">•</span> NLP &amp; RAG ARCHITECT <span className="text-[#8C6D4F] mx-1">•</span> IITM PRAVARTAK R&amp;D
              </p>
            </motion.div>

            {/* 3-Line Description */}
            <motion.div
              variants={fadeUpVariants}
              className="text-xs sm:text-sm md:text-[13.5px] font-light text-[#A8988B] leading-[1.8] tracking-wide max-w-lg mb-6 space-y-1"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              <p>
                Computer Science engineer focused on Deep Learning, NLP, and RAG architectures.
                <br />
                Turning complex datasets and state-of-the-art models into practical, high-impact AI solutions.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeUpVariants}
              className="flex flex-row items-center gap-4 sm:gap-6"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              {/* Explore My Work CTA */}
              <motion.a
                href="#work"
                whileHover={{ scale: 1.02 }}
                className="relative inline-flex items-center space-x-3 px-6 sm:px-7 py-3.5 border border-[#8C6D4F] bg-[#120F0C]/80 hover:border-[#D4AF37] text-[#EAD8C7] hover:text-[#FFF5EB] text-[11px] font-medium tracking-[0.24em] uppercase transition-all duration-300 shadow-[0_0_25px_rgba(212,175,55,0.18)]"
              >
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#E8D7C5]/40 to-transparent pointer-events-none" />
                <span>EXPLORE MY WORK</span>
                <span className="transform transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-xs">
                  ↗
                </span>
              </motion.a>

              {/* Contact / Resume Button */}
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.02 }}
                className="relative inline-flex items-center space-x-2 px-6 sm:px-7 py-3.5 border border-[#8C6D4F]/40 hover:border-[#8C6D4F] text-[#BFA895] hover:text-[#EAD8C7] text-[11px] font-medium tracking-[0.24em] uppercase transition-all duration-300"
              >
                <span>GET IN TOUCH</span>
                <span className="transform transition-transform duration-300 group-hover:translate-y-0.5 text-xs">
                  ↓
                </span>
              </motion.a>
            </motion.div>
          </motion.div>

          {/* CENTER SPACER: Keeps center portrait unobstructed (3 Columns) */}
          <div className="hidden lg:block lg:col-span-3 pointer-events-none" />

          {/* RIGHT: Floating Quote & Signature Block (4 Columns - Right Aligned) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:flex lg:col-span-4 flex-col items-end text-right pointer-events-auto z-20 select-none pr-4"
          >
            <div className="flex flex-col items-end">
              {/* 1. Quote Mark */}
              <span className="text-xl text-[#C99E5D] leading-none font-serif mb-2">
                “
              </span>

              {/* 2. Compact Two-Line Statement */}
              <div 
                className="text-[9.5px] font-medium tracking-[0.24em] uppercase text-[#E0D3C5] space-y-1 mb-3"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                <p>DATA IS THE FOUNDATION.</p>
                <p>INTELLIGENCE IS THE GOAL.</p>
              </div>

              {/* 3. Gold Accent Line */}
              <div className="w-28 h-[1px] bg-gradient-to-l from-[#D4AF37] via-[#E8D7C5]/70 to-transparent shadow-[0_0_8px_rgba(212,175,55,0.4)] mb-2" />

              {/* 4. Fine Monoline Calligraphy Signature in Great Vibes */}
              <div 
                className="text-[2.8rem] text-[#D8AB64] font-normal leading-none"
                style={{ 
                  fontFamily: "'Great Vibes', cursive",
                  letterSpacing: '0.04em',
                }}
              >
                Abinav
              </div>
            </div>
          </motion.div>

        </div>

        {/* Bottom Bar */}
        <div className="relative z-20 flex items-center justify-between border-t border-[#8C6D4F]/15 pt-3 text-[10px] font-mono tracking-widest text-[#8C6D4F] uppercase">
          <span>EDITION 2026</span>
          <span>SCROLL DOWN ↓</span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;