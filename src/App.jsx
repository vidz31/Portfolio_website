import React, { useEffect } from 'react';
import Lenis from 'lenis';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare } from 'lucide-react';

// Global Core Layout Components
import Navbar from './components/Navbar';
import CustomCursor from './components/CustomCursor';
import Background3D from './components/Background3D';
import AIChatbot from './components/AIChatbot';

// Sections
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Achievements from './sections/Achievements';
import Certifications from './sections/Certifications';
import TechStack from './sections/TechStack';
import ResumeDownload from './sections/ResumeDownload';
import Contact from './sections/Contact';

// State Store
import { usePortfolioStore } from './state/usePortfolioStore';

export const App = () => {
  const isLoading = false;
  const { isChatbotOpen, toggleChatbot } = usePortfolioStore();

  // Lenis Smooth Scroll hook
  useEffect(() => {
    if (isLoading) return;

    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // smooth physics curve
      wheelMultiplier: 0.95,
      touchMultiplier: 1.1,
      infinite: false
    });

    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [isLoading]);

  return (
    <>
      {/* Main Page Layout */}
      {!isLoading && (
        <div className="relative">
          <Background3D />
          <CustomCursor />
          <Navbar />
          <Hero />
          <About />
          <Projects />
          <Experience />
          <Achievements />
          <Certifications />
          <TechStack />
          <ResumeDownload />
          <Contact />

          {/* AI Chatbot Drawer/Panel */}
          <AIChatbot />

          {/* Floating Action Button (FAB) to trigger Chatbot */}
          <AnimatePresence>
            {!isChatbotOpen && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleChatbot}
                className="fixed bottom-6 right-6 z-[80] w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white flex items-center justify-center shadow-lg shadow-indigo-600/35 border border-indigo-500/25 cursor-pointer group"
                title="Chat with AI Assistant"
              >
                <div className="relative">
                  <MessageSquare className="w-5 h-5 group-hover:scale-105 transition-transform" />
                  <span className="absolute -top-1.5 -right-1.5 flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                  </span>
                </div>
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      )}
    </>
  );
};

export default App;
