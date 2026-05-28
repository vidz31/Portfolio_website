import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Hash, Download, Palette, Sparkles, X, ChevronRight } from 'lucide-react';
import { usePortfolioStore } from '../state/usePortfolioStore';

export const CommandPalette = () => {
  const { isCommandPaletteOpen, setCommandPaletteOpen, setAccentColor, toggleChatbot } = usePortfolioStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const handleScrollToSection = (id) => {
    setCommandPaletteOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDownloadResume = () => {
    setCommandPaletteOpen(false);
    alert("Vidhi Trivedi's Resume Download Initiated (Mock PDF generated successfully!)");
  };

  const commands = [
    {
      id: 'nav-about',
      category: 'Navigation',
      label: 'Jump to: About Vidhi',
      action: () => handleScrollToSection('about'),
      icon: <Hash className="w-4 h-4 text-blue-400" />
    },
    {
      id: 'nav-skills',
      category: 'Navigation',
      label: 'Jump to: Skill Stack & Stats',
      action: () => handleScrollToSection('skills'),
      icon: <Hash className="w-4 h-4 text-purple-400" />
    },
    {
      id: 'nav-projects',
      category: 'Navigation',
      label: 'Jump to: Core Projects Portfolio',
      action: () => handleScrollToSection('projects'),
      icon: <Hash className="w-4 h-4 text-emerald-400" />
    },
    {
      id: 'nav-experience',
      category: 'Navigation',
      label: 'Jump to: Coding Journey / Experience',
      action: () => handleScrollToSection('experience'),
      icon: <Hash className="w-4 h-4 text-rose-400" />
    },
    {
      id: 'nav-contact',
      category: 'Navigation',
      label: 'Jump to: Direct Contact / Form',
      action: () => handleScrollToSection('contact'),
      icon: <Hash className="w-4 h-4 text-amber-400" />
    },
    {
      id: 'action-resume',
      category: 'Action',
      label: 'Download Professional Resume',
      action: handleDownloadResume,
      icon: <Download className="w-4 h-4 text-green-400" />
    },
    {
      id: 'action-chatbot',
      category: 'Action',
      label: 'Toggle AI Assistant Chat',
      action: () => {
        setCommandPaletteOpen(false);
        toggleChatbot();
      },
      icon: <Sparkles className="w-4 h-4 text-cyan-400" />
    },
    {
      id: 'accent-blue',
      category: 'Theme Accent',
      label: 'Theme Accent: Neon Blue (Default)',
      action: () => {
        setAccentColor('blue');
        setCommandPaletteOpen(false);
      },
      icon: <Palette className="w-4 h-4 text-blue-500" />
    },
    {
      id: 'accent-purple',
      category: 'Theme Accent',
      label: 'Theme Accent: Cosmic Violet',
      action: () => {
        setAccentColor('purple');
        setCommandPaletteOpen(false);
      },
      icon: <Palette className="w-4 h-4 text-purple-500" />
    },
    {
      id: 'accent-emerald',
      category: 'Theme Accent',
      label: 'Theme Accent: Cyber Emerald',
      action: () => {
        setAccentColor('emerald');
        setCommandPaletteOpen(false);
      },
      icon: <Palette className="w-4 h-4 text-emerald-500" />
    }
  ];

  // Filter commands based on search query
  const filteredCommands = commands.filter((cmd) =>
    cmd.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cmd.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(!isCommandPaletteOpen);
      }
      if (e.key === 'Escape') {
        setCommandPaletteOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCommandPaletteOpen, setCommandPaletteOpen]);

  useEffect(() => {
    if (isCommandPaletteOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setSelectedIndex(0);
      setSearchQuery('');
    }
  }, [isCommandPaletteOpen]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredCommands.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredCommands[selectedIndex]) {
        filteredCommands[selectedIndex].action();
      }
    }
  };

  useEffect(() => {
    // Scroll selected item into view
    const listElement = listRef.current;
    if (listElement) {
      const selectedElement = listElement.children[selectedIndex];
      if (selectedElement) {
        const listHeight = listElement.clientHeight;
        const elemTop = selectedElement.offsetTop;
        const elemHeight = selectedElement.clientHeight;
        
        if (elemTop + elemHeight > listElement.scrollTop + listHeight) {
          listElement.scrollTop = elemTop + elemHeight - listHeight;
        } else if (elemTop < listElement.scrollTop) {
          listElement.scrollTop = elemTop;
        }
      }
    }
  }, [selectedIndex]);

  return (
    <AnimatePresence>
      {isCommandPaletteOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCommandPaletteOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: 'spring', duration: 0.3 }}
            className="relative w-full max-w-lg glass-panel border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col z-[101]"
            onKeyDown={handleKeyDown}
          >
            {/* Input Bar */}
            <div className="flex items-center border-b border-white/5 px-4 py-3 gap-3">
              <Search className="w-5 h-5 text-slate-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Search commands or navigate..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                className="w-full bg-transparent text-sm text-slate-100 placeholder-slate-500 border-none outline-none focus:ring-0"
              />
              <div className="flex items-center gap-1.5 shrink-0">
                <kbd className="hidden sm:inline-flex items-center bg-white/5 border border-white/10 text-[9px] font-bold rounded px-1.5 py-0.5 text-slate-400 select-none">
                  ESC
                </kbd>
                <button
                  onClick={() => setCommandPaletteOpen(false)}
                  className="p-1 rounded hover:bg-white/5 text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* List Results */}
            <div 
              ref={listRef}
              className="max-h-[300px] overflow-y-auto py-2 divide-y divide-white/5 select-none"
            >
              {filteredCommands.length > 0 ? (
                filteredCommands.map((cmd, index) => {
                  const isSelected = index === selectedIndex;
                  return (
                    <div
                      key={cmd.id}
                      onClick={() => cmd.action()}
                      onMouseEnter={() => setSelectedIndex(index)}
                      className={`flex items-center justify-between px-4 py-3 cursor-pointer transition-colors duration-150 ${
                        isSelected 
                          ? 'bg-blue-600/10 text-white border-l-2 border-blue-500' 
                          : 'text-slate-300 hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`shrink-0 ${isSelected ? 'scale-110' : ''} transition-transform`}>
                          {cmd.icon}
                        </span>
                        <div>
                          <div className="text-xs font-semibold tracking-wide">
                            {cmd.label}
                          </div>
                          <div className="text-[10px] text-slate-500 font-medium mt-0.5">
                            {cmd.category}
                          </div>
                        </div>
                      </div>
                      
                      {isSelected && (
                        <ChevronRight className="w-4 h-4 text-blue-400 animate-pulse" />
                      )}
                    </div>
                  );
                })
              ) : (
                <div className="px-4 py-8 text-center text-xs text-slate-500">
                  No commands match your search query.
                </div>
              )}
            </div>

            {/* Footer tips */}
            <div className="bg-[#05060f]/60 px-4 py-2 text-[10px] text-slate-500 flex justify-between items-center border-t border-white/5">
              <span>Use ↑↓ keys to select, ENTER to trigger</span>
              <span className="hidden sm:inline">Press Ctrl+K anytime</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
