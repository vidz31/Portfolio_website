import React from 'react';
import { motion } from 'framer-motion';
import { Users, Calendar, MapPin } from 'lucide-react';
import { SpotlightCard } from '../components/ui/SpotlightCard';

const experiences = [
  {
    role: 'Junior Training Coordinator',
    company: 'Training & Placement Cell, MSU Baroda',
    location: 'Vadodara, Gujarat',
    duration: 'Jul 2025 - May-2026',
    icon: <Users className="w-5 h-5 text-cyan-400" />,
    tags: ['Leadership', 'Corporate Outreach', 'Operations', 'Communications'],
    bullets: [
      'Coordinated training sessions, workshops, and skill programs to enhance students\' placement readiness.',
      'Tracked participation, training progress, and placement eligibility records across batches.'
    ]
  },
  {
    role: 'Web Developer Intern',
    company: 'Voldebug Innovations Pvt. Ltd.',
    location: 'Vadodara, Gujarat',
    duration: 'May 2024 – Aug 2024',
    icon: <Users className="w-5 h-5 text-purple-400" />,
    tags: ['PHP', 'Web Development', 'Internship', 'UI', 'Backend'],
    bullets: [
      'Developed and maintained PHP-based web applications.',
      'Implemented database connectivity and backend logic for dynamic web pages.',
      'Improved UI functionality and responsiveness of client websites.',
      'Collaborated with development teams to optimize performance and debugging.'
    ]
  }
];

export const Experience = () => {
  return (
    <section id="experience" className="py-28 px-4 relative max-w-5xl mx-auto border-t border-white/5 overflow-hidden">
      {/* Mesh grid background */}
      <div className="absolute inset-0 grid-mesh opacity-20 pointer-events-none" />

      {/* Section Title */}
      <div className="flex flex-col items-center mb-20 relative z-10">
        <h2 className="cinematic-header text-4xl sm:text-6xl text-white text-center">
          Work <span className="text-stroke-title uppercase">Experience</span>
        </h2>
        <div className="w-8 h-[2px] bg-gradient-to-r from-cyan-400 to-indigo-500 mt-4" />
      </div>

      {/* Trajectory Timeline Container */}
      <div className="relative max-w-4xl mx-auto z-10 px-4">
        {/* Central glowing vertical track line */}
        <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-[2px] bg-gradient-to-b from-cyan-500 via-indigo-500 to-purple-600 transform md:-translate-x-1/2 opacity-35" />

        <div className="flex flex-col gap-16">
          {experiences.map((job, idx) => {
            const isLeft = idx % 2 === 0;

            return (
              <div 
                key={job.role} 
                className={`relative flex flex-col md:flex-row items-stretch w-full ${
                  isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* 1. Pulse intersection point on the track line */}
                <div className="absolute left-6 md:left-1/2 top-6 -translate-x-1/2 z-20">
                  <div className="relative flex items-center justify-center">
                    <motion.div
                      animate={{ scale: [1, 1.4, 1] }}
                      transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                      className="absolute w-5 h-5 bg-cyan-500/20 rounded-full border border-cyan-400/40"
                    />
                    <div className="w-2.5 h-2.5 bg-gradient-to-tr from-cyan-400 to-indigo-500 rounded-full shadow-lg shadow-cyan-500/50" />
                  </div>
                </div>

                {/* 2. Left/Right card content wrapper */}
                <div className={`w-full md:w-[45%] pl-12 md:pl-0 ${isLeft ? 'md:pr-8' : 'md:pl-8'}`}>
                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.7, type: 'spring', damping: 22 }}
                  >
                    <SpotlightCard className="p-6 rounded-2xl hover:border-cyan-500/20 transition-all duration-300 relative">
                      {/* Job Header & Metadata */}
                      <div className="flex justify-between items-start gap-4 mb-4 flex-wrap">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-white/5 border border-white/5 rounded-xl text-cyan-400">
                            {job.icon}
                          </div>
                          <div>
                            <h3 className="text-sm sm:text-base font-black uppercase text-white font-syne tracking-wide">
                              {job.role}
                            </h3>
                            <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block mt-0.5">
                              {job.company}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Location & Time details */}
                      <div className="flex items-center gap-4 text-[9px] font-bold text-slate-400 uppercase tracking-widest font-mono mb-4 bg-white/5 px-3 py-1.5 rounded-lg w-fit border border-white/5">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-cyan-400" /> {job.duration}
                        </span>
                        <span className="w-1 h-1 bg-slate-700 rounded-full" />
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-indigo-400" /> {job.location}
                        </span>
                      </div>

                      {/* Description Bullets */}
                      <ul className="flex flex-col gap-2.5 mb-5 text-[11px] sm:text-xs text-slate-400 leading-relaxed font-sans">
                        {job.bullets.map((bullet) => (
                          <li key={bullet} className="flex gap-2.5 items-start">
                            <span className="w-1.5 h-1.5 bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full mt-1.5 shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tech tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {job.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[8px] font-bold uppercase tracking-widest bg-white/5 border border-white/5 text-slate-300 px-2.5 py-0.5 rounded font-mono"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </SpotlightCard>
                  </motion.div>
                </div>

                {/* 3. Empty spacer for alignment on large screens */}
                <div className="hidden md:block w-[10%] shrink-0" />
                <div className="hidden md:block w-[45%]" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
