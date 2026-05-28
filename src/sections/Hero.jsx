import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Magnetic } from '../components/ui/Magnetic';

const roles = ['AI/ML Engineer', 'Data Science Engineer', 'Full Stack Developer'];

export const Hero = () => {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter speed states
  useEffect(() => {
    const activeWord = roles[currentRoleIndex];
    const typingSpeed = isDeleting ? 40 : 100;
    
    const handleTyping = () => {
      if (!isDeleting) {
        setDisplayedText(activeWord.substring(0, displayedText.length + 1));
        if (displayedText === activeWord) {
          setTimeout(() => setIsDeleting(true), 2500); // Wait on word
        }
      } else {
        setDisplayedText(activeWord.substring(0, displayedText.length - 1));
        if (displayedText === '') {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentRoleIndex]);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      id="home"
      className="relative min-h-svh flex flex-col items-center justify-center pt-20 px-4 overflow-hidden"
    >
      {/* Content Container */}
      <div className="z-10 max-w-6xl w-full flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
        {/* Title block */}
        <div className="w-full lg:w-1/2 text-center lg:text-left flex flex-col items-center lg:items-start select-none">
        
        {/* Huge bold typography name (Slightly smaller text size) */}
        <h1 className="cinematic-header text-3xl sm:text-5xl md:text-6xl tracking-tight text-white leading-tight font-black uppercase">
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="block"
          >
            Hi, I'm <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 via-indigo-400 to-purple-500 drop-shadow-[0_0_15px_rgba(6,182,212,0.15)]">VIDHI TRIVEDI</span>
          </motion.span>
        </h1>

        {/* Roles typewriter rotating subtitle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-6 text-xl sm:text-3xl font-extrabold tracking-tight text-cyan-400 min-h-9 flex items-center justify-center lg:justify-start gap-1 font-sans"
        >
          <span>{displayedText}</span>
          <span className="w-0.75 h-6.5 bg-cyan-400 animate-pulse" />
        </motion.div>

        {/* Biography Capsule */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-8 text-slate-400 text-xs sm:text-sm max-w-xl leading-relaxed font-semibold font-sans px-4 lg:px-0"
        >
          Aspiring Computer Science Engineer specializing in machine learning pipelines, quantitative data science, and end-to-end full-stack web architectures. Dedicated to building responsive, scalable software solutions.
        </motion.p>

        {/* CTA Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center w-full sm:w-auto"
        >
          <Magnetic>
            <button
              onClick={scrollToProjects}
              className="px-8 py-3.5 w-44 rounded-full bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-[10px] font-bold uppercase tracking-widest transition-all duration-300 shadow-lg shadow-indigo-600/35 border border-indigo-500/25 cursor-pointer"
            >
              View Projects
            </button>
          </Magnetic>

          <Magnetic>
            <button
              onClick={scrollToContact}
              className="px-8 py-3.5 w-44 rounded-full bg-transparent hover:bg-white/5 text-slate-300 text-[10px] font-bold uppercase tracking-widest transition-all duration-300 border border-white/10 hover:border-white/30 cursor-pointer"
            >
              Contact Me
            </button>
          </Magnetic>
        </motion.div>
        </div>

        {/* Profile Image Section */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="w-full lg:w-1/2 flex items-center justify-center"
        >
          <div className="relative w-90 h-90 sm:w-96 sm:h-96 flex items-center justify-center">
            {/* Concentric Circle Rings */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="absolute w-full h-full rounded-full border-4 border-cyan-400/40" />
              <div className="absolute w-5/6 h-5/6 rounded-full border-4 border-indigo-400/40" />
              <div className="absolute w-5/6 h-5/6 rounded-full border-2 border-purple-400/40" />
            </div>
            {/* Profile Image as Circle */}
            <div className="relative w-4/5 h-4/5 rounded-full overflow-hidden shadow-2xl shadow-cyan-900/40 z-10">
              <img 
                src="/profile.jpeg" 
                alt="Vidhi Trivedi" 
                className="w-full h-full object-cover rounded-full"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent rounded-full" />
            </div>
            {/* Accent elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-linear-to-br from-cyan-400/20 to-indigo-500/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-linear-to-tr from-purple-500/20 to-cyan-400/10 rounded-full blur-3xl" />
          </div>
        </motion.div>
      </div>

      {/* Down Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-slate-600 opacity-60">
        <span className="text-[8px] font-bold uppercase tracking-widest">Scroll</span>
        <motion.div 
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-4 h-7 border border-slate-600 rounded-full flex justify-center p-1"
        >
          <div className="w-1 h-1 bg-cyan-400 rounded-full" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
