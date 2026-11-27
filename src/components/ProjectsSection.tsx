import React from 'react';
import { motion } from 'framer-motion';
import ScrollStack, { ScrollStackItem } from './ScrollStack';

interface Project {
  number: string;
  title: string;
  category: string;
  description: string;
  actionUrl: string;
  actionLabel: string;
  isLive?: boolean;
  tech: string[];
  metrics: { label: string; value: string }[];
}

const projects: Project[] = [
  {
    number: '01',
    title: 'EatFish AI Classifier',
    category: 'COMPUTER VISION / EDGE-OPTIMIZED DEEP LEARNING',
    description:
      'Minimal, professional mobile-first AI fish classification web application powered by a trained MobileNetV3Small neural network. Enables real-time browser inference via WebRTC camera streaming and photo uploads with 224×224 RGB tensor preprocessing, duplicate submission protection, and live species probability distribution.',
    actionUrl: 'https://eatfish-classifier.onrender.com',
    actionLabel: 'LAUNCH LIVE PLATFORM',
    isLive: true,
    tech: [
      'MobileNetV3Small',
      'TensorFlow / Keras',
      'FastAPI',
      'React 19',
      'Tailwind CSS v4',
      'WebRTC API',
      'NumPy & Pillow',
      'Uvicorn',
    ],
    metrics: [
      { label: 'NEURAL NET', value: 'MobileNetV3Small (Keras)' },
      { label: 'PIPELINE', value: 'FastAPI & 224×224 Tensors' },
      { label: 'INSPECTION', value: 'WebRTC & Class Probabilities' },
    ],
  },
  {
    number: '02',
    title: 'DiaCare Prediction Platform',
    category: 'HEALTHCARE AI / CLINICAL ML',
    description:
      'Full-stack intelligent healthcare application engineered for predicting future risk of Gestational Diabetes and Type 2 Diabetes. Utilized trained Logistic Regression algorithms, comprehensive patient health assessment forms, personalized recommendations, and automated clinical PDF report generation.',
    actionUrl: 'https://diacare-ve2o.onrender.com/',
    actionLabel: 'LAUNCH LIVE APPLICATION',
    isLive: true,
    tech: [
      'Python',
      'Flask',
      'Scikit-learn',
      'Machine Learning',
      'Logistic Regression',
      'HTML',
      'CSS',
      'Supabase',
    ],
    metrics: [
      { label: 'ALGORITHM', value: 'Logistic Regression' },
      { label: 'DIAGNOSTICS', value: 'Gestational & Type 2 Risk' },
      { label: 'REPORTS', value: 'Automated PDF Generation' },
    ],
  },
  {
    number: '03',
    title: 'Telugu ASR Evaluation',
    category: 'SPEECH AI / LOW-RESOURCE NLP',
    description:
      'Benchmark evaluation and acoustic analysis of OpenAI Whisper Automatic Speech Recognition models tailored for the Telugu low-resource language. Explored multilingual representations, acoustic fine-tuning, and cross-lingual approaches to analyze speech recognition performance, evaluating an approximate 70% Word Error Rate (WER).',
    actionUrl: 'https://huggingface.co/vasanth0475/whisper-telugu',
    actionLabel: 'VIEW ON HUGGING FACE',
    isLive: false,
    tech: [
      'OpenAI Whisper',
      'PyTorch',
      'Hugging Face',
      'Speech Recognition',
      'Acoustic NLP',
      'Python',
    ],
    metrics: [
      { label: 'MODEL', value: 'Whisper ASR Architecture' },
      { label: 'TARGET', value: 'Telugu (Low-Resource)' },
      { label: 'BENCHMARK', value: '~70% Word Error Rate' },
    ],
  },
];

export const ProjectsSection: React.FC = () => {
  return (
    <section
      id="work"
      className="relative w-full bg-black text-[#E8DFD8] font-sans selection:bg-[#1B4332] selection:text-[#F7E7C4] pt-20 pb-32 px-6 sm:px-12 lg:px-20"
    >
      {/* Studio Ambient Glows */}
      <div className="absolute top-1/4 left-1/3 w-[36rem] h-[36rem] bg-[#D4AF37]/5 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-[#1B4332]/[0.08] rounded-full blur-[170px] pointer-events-none" />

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
            02 / FEATURED WORK
          </span>
          <div className="w-20 h-[1px] bg-gradient-to-r from-[#D4AF37]/80 via-[#8C6D4F]/40 to-transparent" />
        </motion.div>

        {/* Section Headline */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16"
        >
          <h2
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] tracking-tight uppercase leading-[0.85] select-none"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#D5CBC0] to-[#605448] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
              SELECTED WORKS.
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#C99E5D] to-[#543B1A] drop-shadow-[0_8px_25px_rgba(201,158,93,0.35)]">
              ENGINEERED VALUE.
            </span>
          </h2>

          <p
            className="text-xs sm:text-sm font-light text-[#A8988B] max-w-sm mt-4 md:mt-0 leading-relaxed"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Scroll down to unfold the system architecture cards. Each platform was built to solve complex operational challenges.
          </p>
        </motion.div>

        {/* Stacking Deck */}
        <ScrollStack
          itemDistance={420}
          itemScale={0.04}
          itemStackDistance={32}
          stackPosition="13vh"
        >
          {projects.map((project) => (
            <ScrollStackItem key={project.title}>
              <div className="relative w-full rounded-2xl border border-[#8C6D4F]/50 bg-[#0E0C0A] p-7 sm:p-10 lg:p-11 shadow-[0_25px_70px_rgba(0,0,0,0.98)] group overflow-hidden transition-colors duration-500 hover:border-[#D4AF37]">
                
                {/* Top Gold Border Light Flare */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/80 to-transparent" />

                {/* Corner Minimal L-Brackets */}
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />

                {/* Big Background Watermark Number */}
                <span
                  className="absolute -bottom-6 -right-3 text-8xl sm:text-9xl font-bold text-[#EAD8C7]/5 select-none pointer-events-none leading-none"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {project.number}
                </span>

                {/* Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
                  
                  {/* Left Column (7 Cols) */}
                  <div className="lg:col-span-7 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center space-x-3 mb-4">
                        <span className="text-xs font-mono font-bold text-[#D4AF37]">
                          {project.number} //
                        </span>
                        <span className="text-[10.5px] font-mono tracking-[0.25em] uppercase text-[#A8988B]">
                          {project.category}
                        </span>
                      </div>

                      <h3
                        className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white mb-4 group-hover:text-[#F7E7C4] transition-colors uppercase leading-[0.9]"
                        style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                      >
                        {project.title}
                      </h3>

                      <p
                        className="text-xs sm:text-sm md:text-[14px] font-light text-[#BDB0A4] leading-[1.85] tracking-wide mb-8 max-w-2xl"
                        style={{ fontFamily: "'Montserrat', sans-serif" }}
                      >
                        {project.description}
                      </p>
                    </div>

                    {/* Tech Stack Pills */}
                    <div className="flex flex-wrap gap-2 pt-6 border-t border-[#8C6D4F]/25">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 text-[10px] font-medium tracking-[0.16em] uppercase rounded-sm border border-[#8C6D4F]/40 bg-[#16120E] text-[#E8D7C5] group-hover:border-[#D4AF37]/50 transition-all duration-300"
                          style={{ fontFamily: "'Montserrat', sans-serif" }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Column (5 Cols) */}
                  <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6 lg:pl-6 lg:border-l lg:border-[#8C6D4F]/25">
                    <div className="space-y-3">
                      <span className="text-[9.5px] font-mono tracking-[0.25em] uppercase text-[#8C6D4F] block mb-2">
                        // ARCHITECTURE METRICS
                      </span>
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="p-3.5 rounded-sm border border-[#8C6D4F]/25 bg-[#050403] flex items-center justify-between"
                        >
                          <span className="text-[10px] font-mono text-[#A8988B]">
                            {m.label}
                          </span>
                          <span className="text-[11px] font-mono font-medium text-[#F7E7C4]">
                            {m.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    <a
                      href={project.actionUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center space-x-3 px-6 py-3.5 border border-[#8C6D4F] bg-[#16120E] hover:border-[#D4AF37] hover:bg-[#D4AF37] text-[#EAD8C7] hover:text-black text-[11px] font-medium tracking-[0.24em] uppercase transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.1)] group/btn"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      {project.isLive && (
                        <span className="w-2.5 h-2.5 rounded-full bg-[#1B4332] border border-[#52B788] animate-pulse shadow-[0_0_10px_#1B4332]" />
                      )}
                      <span>{project.actionLabel}</span>
                      <span className="text-xs transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform">↗</span>
                    </a>
                  </div>

                </div>
              </div>
            </ScrollStackItem>
          ))}
        </ScrollStack>

      </div>
    </section>
  );
};

export default ProjectsSection;