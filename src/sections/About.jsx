import React from 'react';
import { GraduationCap, Code, Cpu, Calendar, Sparkles } from 'lucide-react';
import { SpotlightCard } from '../components/ui/SpotlightCard';

const stats = [
  { label: 'MSU Baroda CS CGPA', value: '9.14 / 10', icon: <GraduationCap className="w-5 h-5 text-indigo-400" /> },
  { label: 'Engineering Projects', value: '4 Major Systems', icon: <Code className="w-5 h-5 text-purple-400" /> },
  { label: 'Fields of Action', value: 'AI / DS / Dev', icon: <Cpu className="w-5 h-5 text-emerald-400" /> },
];

const milestones = [
  {
    year: 'Jul 2025 - Present',
    role: 'Junior Training Coordinator',
    place: 'Training & Placement Cell, MSU Baroda',
    details: 'Coordinating student placement preparation sessions, managing eligibility metrics, and conducting outreach with industrial recruiters.'
  },
  {
    year: '2024 - 2027',
    role: 'B.E. in Computer Science & Engineering',
    place: 'MSU Baroda, FTE',
    details: 'Pursuing undergraduate degree in Computer Science. Maintaining a cumulative CGPA of 9.14. Deep diving into ML models, algorithms, and system architecture.'
  },
  {
    year: 'May - Aug 2024',
    role: 'Web Developer Intern',
    place: 'Voldebug Innovations Pvt. Ltd.',
    details: 'Built PHP-based web applications with optimized database queries and responsive UI layouts using React, JavaScript, HTML5, and CSS3.'
  },
  {
    year: '2021 - 2024',
    role: 'Diploma in Computer Engineering',
    place: 'MSU Baroda, Polytechnic',
    details: 'Graduated with 90.76%. Gained core foundational knowledge in software design, object-oriented concepts, and basic data structures.'
  }
];

export const About = () => {
  return (
    <section id="about" className="py-28 px-4 relative max-w-6xl mx-auto border-t border-white/5">
      {/* Section Title */}
      <div className="flex flex-col items-center mb-16">
        <h2 className="cinematic-header text-4xl sm:text-6xl text-white text-center">
          About <span className="text-stroke-title uppercase">Vidhi</span>
        </h2>
        <div className="w-8 h-[2px] bg-gradient-to-r from-indigo-500 to-purple-500 mt-4" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Biography Block */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <SpotlightCard className="p-8">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2 font-syne uppercase tracking-wide">
              <Sparkles className="w-5 h-5 text-indigo-400" /> Who Am I
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed mb-4 font-sans">
              I am a results-driven Computer Science undergraduate at MSU Baroda with hands-on experience in full-stack web development, machine learning models, and AI-powered application design. I specialize in architecting end-to-end software solutions—translating complex requirements into responsive user interfaces and predictive data analytics dashboards.
            </p>
            <p className="text-slate-300 text-sm leading-relaxed font-sans">
              With a stellar academic track record (CGPA 9.14 in B.E. and 90.76% in Diploma), my technical expertise spans writing RESTful APIs, building scalable backend services, and optimizing database designs. Combining a solid engineering mindset with strong communication and leadership abilities, I bridge the gap between complex machine learning workflows and seamless user experiences.
            </p>
          </SpotlightCard>

          {/* Core Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {stats.map((stat) => (
              <SpotlightCard key={stat.label} className="p-5 flex flex-col justify-between min-h-[140px]">
                <div className="p-2 bg-white/5 border border-white/5 rounded-xl w-fit">
                  {stat.icon}
                </div>
                <div>
                  <div className="text-xl font-extrabold text-white font-mono">{stat.value}</div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
                    {stat.label}
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>

        {/* Timeline Journey Block */}
        <div className="lg:col-span-5">
          <SpotlightCard className="p-6 h-full flex flex-col justify-between">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-1.5 font-syne">
              <Calendar className="w-4 h-4 text-purple-400" /> Education & Journey
            </h4>
            
            <div className="relative border-l border-white/5 pl-5 ml-2 flex flex-col gap-8">
              {milestones.map((milestone) => (
                <div key={milestone.role} className="relative group">
                  {/* Dot pulse */}
                  <span className="absolute -left-[27px] top-1 flex h-3.5 w-3.5 items-center justify-center">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-500/10 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-indigo-500"></span>
                  </span>
                  
                  <div className="text-[9px] uppercase font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full w-fit mb-2 font-mono">
                    {milestone.year}
                  </div>
                  <h5 className="text-xs font-bold text-slate-100 uppercase tracking-wide font-syne">{milestone.role}</h5>
                  <div className="text-[10px] text-slate-500 font-bold mb-1 uppercase tracking-wide">{milestone.place}</div>
                  <p className="text-[11px] text-slate-400 leading-relaxed font-sans">{milestone.details}</p>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};

export default About;
