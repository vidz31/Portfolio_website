import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Mail, Moon } from 'lucide-react';
import { useScrollDirection } from '../hooks/useScrollDirection';

const navItems = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Projects', id: 'projects' },
  { label: 'Hackathons', id: 'achievements' },
  { label: 'Certificates', id: 'certifications' },
  { label: 'Tech Stack', id: 'techstack' },
  { label: 'Resume', id: 'resume' },
  { label: 'Contact', id: 'contact' },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { scrollDirection, scrollY } = useScrollDirection();

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 250;
      
      for (const item of navItems) {
        const element = document.getElementById(item.id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Determine if navbar should hide on scroll
  const isNavbarHidden = scrollDirection === 'down' && scrollY > 100;

  return (
    <header>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: isNavbarHidden ? -100 : 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-6 left-1/2 -translate-x-1/2 w-[95%] max-w-5xl z-50 glass-card rounded-full px-6 py-3 flex items-center justify-between border border-white/5 shadow-2xl"
      >
        {/* VT Logo */}
        <div 
          onClick={() => scrollToSection('home')}
          className="flex items-center gap-2 cursor-pointer group shrink-0"
          data-hover-text="Home"
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white font-mono font-bold text-xs shadow-lg group-hover:scale-105 transition-transform duration-300">
            VT
          </div>
          <span className="font-syne font-black text-xs tracking-widest text-slate-100 uppercase">
            VIDHI <span className="text-indigo-400">/&gt;</span>
          </span>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-5">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`text-[9px] font-extrabold tracking-widest uppercase transition-all duration-300 relative py-1 px-1.5 ${
                activeSection === item.id 
                  ? 'text-white' 
                  : 'text-slate-500 hover:text-slate-200'
              }`}
              data-hover-text={item.label}
            >
              {item.label}
              {activeSection === item.id && (
                <motion.div 
                  layoutId="navIndicator" 
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                  transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Social Square Icons & Theme Icon */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Theme Icon toggle visual */}
          <div className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/5 cursor-pointer transition-colors mr-1">
            <Moon className="w-4 h-4" />
          </div>

          <div className="hidden sm:flex items-center gap-2">
            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/vidhi-trivedi-a35b31309/"
              target="_blank"
              rel="noreferrer"
              className="w-7 h-7 bg-[#0077b5] text-white flex items-center justify-center rounded-lg hover:scale-105 transition-transform shadow-md"
              title="LinkedIn"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </a>
            
            {/* GitHub */}
            <a
              href="https://github.com/vidz31"
              target="_blank"
              rel="noreferrer"
              className="w-7 h-7 bg-[#171515] text-white flex items-center justify-center rounded-lg hover:scale-105 transition-transform shadow-md border border-white/5"
              title="GitHub"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            </a>

            {/* Mail */}
            <a
              href="mailto:vidhitrivedi3110@gmail.com"
              className="w-7 h-7 bg-[#ea4335] text-white flex items-center justify-center rounded-lg hover:scale-105 transition-transform shadow-md"
              title="Email"
            >
              <Mail className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-1.5 rounded-full text-slate-400 hover:text-white border border-white/5 hover:bg-white/5 lg:hidden transition-colors"
            data-hover-text="Menu"
          >
            {isOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed top-20 left-1/2 -translate-x-1/2 w-[90%] glass-card rounded-2xl z-40 p-6 flex flex-col gap-3 border border-white/5 lg:hidden shadow-2xl"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`text-xs font-bold tracking-widest uppercase text-left py-2 border-b border-white/5 transition-colors ${
                  activeSection === item.id ? 'text-indigo-400' : 'text-slate-400'
                }`}
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
