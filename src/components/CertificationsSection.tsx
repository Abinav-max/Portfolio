import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

interface Certification {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  category: string;
  highlight: string;
  badgeText: string;
  colSpan: string;
}

const certifications: Certification[] = [
  {
    id: '01',
    title: 'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional',
    issuer: 'Oracle',
    date: 'OCT 2025',
    category: 'PROFESSIONAL CREDENTIAL',
    highlight: 'Advanced validation in LLMs, Prompt Engineering, OCI Generative AI Service, Fine-Tuning, and RAG architectural patterns.',
    badgeText: 'ORACLE CERTIFIED',
    colSpan: 'lg:col-span-6',
  },
  {
    id: '02',
    title: 'Oracle Certified Foundations Associate – Agentic AI',
    issuer: 'Oracle',
    date: 'AUG 2026',
    category: 'AGENTIC SYSTEMS',
    highlight: 'Comprehensive foundation in Autonomous AI Agents, Multi-Agent Orchestration, Decision Loops, and Tool Integration.',
    badgeText: 'AGENTIC AI',
    colSpan: 'lg:col-span-6',
  },
  {
    id: '03',
    title: 'AI Literacy',
    issuer: 'IBM SkillsBuild',
    category: 'FOUNDATIONAL AI',
    highlight: 'Foundations of Artificial Intelligence principles, ethical AI stewardship, neural networks, and real-world deployment practices.',
    badgeText: 'IBM SKILLSBUILD',
    colSpan: 'lg:col-span-4',
  },
  {
    id: '04',
    title: 'Certified Infra AI Expert: End-to-End GPU-Accelerated AI',
    issuer: 'Udemy',
    category: 'GPU ACCELERATION & INFRA',
    highlight: 'GPU-accelerated deep learning compute pipelines, CUDA memory optimization, and scalable high-throughput model training.',
    badgeText: 'GPU ACCELERATION',
    colSpan: 'lg:col-span-4',
  },
  {
    id: '05',
    title: 'Designing E-Commerce Website',
    issuer: 'GUVI (an HCL initiative)',
    category: 'WEB & INTERFACE ARCHITECTURE',
    highlight: 'E-Commerce frontend architecture, responsive design fundamentals, product workflow engineering, and user-centric web UX.',
    badgeText: 'HCL / GUVI',
    colSpan: 'lg:col-span-4',
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 25, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.85,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export const CertificationsSection: React.FC = () => {
  return (
    <section
      id="certifications"
      className="relative w-full bg-black text-[#E8DFD8] font-sans selection:bg-[#1B4332] selection:text-[#F7E7C4] pt-12 pb-28 px-6 sm:px-12 lg:px-20 overflow-hidden"
    >
      {/* Ambient Radial Glows */}
      <div className="absolute top-1/3 right-1/4 w-[32rem] h-[32rem] bg-[#D4AF37]/5 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[28rem] h-[28rem] bg-[#1B4332]/[0.08] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Eyebrow Header */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center space-x-4 mb-5"
        >
          <span
            className="text-[11px] font-medium tracking-[0.35em] uppercase text-[#D4AF37]"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            05 / CERTIFICATIONS
          </span>
          <div className="w-20 h-[1px] bg-gradient-to-r from-[#D4AF37]/80 via-[#8C6D4F]/40 to-transparent" />
        </motion.div>

        {/* Section Headline */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14"
        >
          <h2
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] tracking-tight uppercase leading-[0.85] select-none"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#D5CBC0] to-[#605448] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
              CREDENTIALS &amp;
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#C99E5D] to-[#543B1A] drop-shadow-[0_8px_25px_rgba(201,158,93,0.35)]">
              CERTIFICATIONS.
            </span>
          </h2>
        </motion.div>

        {/* Certifications Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6"
        >
          {certifications.map((cert) => (
            <motion.div
              key={cert.id}
              variants={cardVariants}
              whileHover={{ y: -5, transition: { duration: 0.25 } }}
              className={`${cert.colSpan} relative p-8 rounded-sm border border-[#8C6D4F]/35 bg-[#100D0B]/85 backdrop-blur-xl overflow-hidden transition-all duration-500 hover:border-[#D4AF37]/80 hover:shadow-[0_16px_45px_rgba(212,175,55,0.14)] group`}
            >
              {/* Top Accent Gradient Border */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Corner Pins */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#D4AF37]/40 group-hover:border-[#D4AF37] transition-colors duration-300" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#D4AF37]/40 group-hover:border-[#D4AF37] transition-colors duration-300" />

              {/* Header Info */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-[#D4AF37] group-hover:text-[#F3DBB3] transition-colors">
                  {cert.badgeText}
                </span>
                {cert.date && (
                  <span className="text-[10px] font-mono px-2.5 py-0.5 border border-[#8C6D4F]/40 text-[#C4B5A5] bg-[#17130F] group-hover:border-[#D4AF37]/50 group-hover:text-white transition-all">
                    {cert.date}
                  </span>
                )}
              </div>

              {/* Title */}
              <h3
                className="text-2xl sm:text-3xl font-normal tracking-wide text-white mb-2 group-hover:text-[#F7E7C4] transition-colors leading-tight"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {cert.title}
              </h3>

              {/* Issuer */}
              <span
                className="block text-[11px] font-medium tracking-[0.2em] uppercase text-[#8C6D4F] mb-4"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {cert.issuer}
              </span>

              {/* Highlight */}
              <p
                className="text-xs sm:text-[13px] text-[#A8988B] font-light leading-relaxed group-hover:text-[#D5CBC0] transition-colors"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {cert.highlight}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CertificationsSection;
