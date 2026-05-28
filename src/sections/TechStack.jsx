import React from 'react';
import { motion } from 'framer-motion';

const techItems = [
  // Languages
  { name: 'Python', category: 'languages', icon: <span className="text-sky-300 font-bold font-mono text-[9px] mr-1.5 bg-sky-300/10 px-1 rounded">PY</span> },
  { name: 'JavaScript', category: 'languages', icon: <span className="text-yellow-400 font-bold font-mono text-[9px] mr-1.5 bg-yellow-400/10 px-1 rounded">JS</span> },
  { name: 'Java', category: 'languages', icon: <span className="text-orange-400 font-bold font-mono text-[9px] mr-1.5 bg-orange-400/10 px-1 rounded">JV</span> },
  { name: 'C', category: 'languages', icon: <span className="text-indigo-400 font-bold font-mono text-[9px] mr-1.5 bg-indigo-400/10 px-1 rounded">C</span> },
  { name: 'C#', category: 'languages', icon: <span className="text-purple-400 font-bold font-mono text-[9px] mr-1.5 bg-purple-400/10 px-1 rounded">C#</span> },
  { name: 'SQL', category: 'languages', icon: <span className="text-cyan-600 font-bold font-mono text-[9px] mr-1.5 bg-cyan-600/10 px-1 rounded">SQ</span> },
  { name: 'PHP', category: 'languages', icon: <span className="text-indigo-300 font-bold font-mono text-[9px] mr-1.5 bg-indigo-300/10 px-1 rounded">PHP</span> },
  { name: 'C++', category: 'languages', icon: <span className="text-blue-300 font-bold font-mono text-[9px] mr-1.5 bg-blue-300/10 px-1 rounded">C++</span> },

  
  // Frontend
  { name: 'React.js', category: 'frontend', icon: <span className="text-cyan-400 font-bold font-mono text-[8px] mr-1.5 bg-cyan-400/10 px-1 rounded">R</span> },
  { name: 'HTML5', category: 'frontend', icon: <span className="text-orange-500 font-bold font-mono text-[8px] mr-1.5 bg-orange-500/10 px-1.5 rounded">H5</span> },
  { name: 'CSS3', category: 'frontend', icon: <span className="text-blue-500 font-bold font-mono text-[8px] mr-1.5 bg-blue-500/10 px-1.5 rounded">C3</span> },
  { name: 'Bootstrap', category: 'frontend', icon: <span className="text-purple-500 font-bold font-mono text-[8px] mr-1.5 bg-purple-500/10 px-1 rounded">BS</span> },
  { name: 'Tailwind CSS', category: 'frontend', icon: <span className="text-cyan-400 font-bold font-mono text-[7px] mr-1.5 bg-cyan-400/10 px-1 rounded">TW</span> },
  
  // Backend
  { name: 'Node.js', category: 'backend', icon: <span className="text-green-500 font-bold font-mono text-[8px] mr-1.5 bg-green-500/10 px-1 rounded">N</span> },
  { name: 'Express.js', category: 'backend', icon: <span className="text-slate-400 font-bold font-mono text-[8px] mr-1.5 bg-slate-400/10 px-1.5 rounded">EX</span> },
  { name: 'ASP.NET Core', category: 'backend', icon: <span className="text-purple-400 font-bold font-mono text-[7px] mr-1.5 bg-purple-400/10 px-1 rounded">.NET</span> },
  { name: 'REST APIs', category: 'backend', icon: <span className="text-rose-400 font-bold font-mono text-[7px] mr-1.5 bg-rose-400/10 px-1 rounded">API</span> },
  { name: 'JWT Auth', category: 'backend', icon: <span className="text-indigo-500 font-bold font-mono text-[7px] mr-1.5 bg-indigo-500/10 px-1 rounded">JWT</span> },
  
  // Databases
  { name: 'MongoDB', category: 'databases', icon: <span className="text-emerald-500 font-bold font-mono text-[8px] mr-1.5 bg-emerald-500/10 px-1 rounded">DB</span> },
  { name: 'MySQL', category: 'databases', icon: <span className="text-cyan-600 font-bold font-mono text-[8px] mr-1.5 bg-cyan-600/10 px-1 rounded">SQ</span> },
  { name: 'Database Design & Optimization', category: 'databases', icon: <span className="text-emerald-400 font-bold font-mono text-[8px] mr-1.5 bg-emerald-400/10 px-1 rounded">DBO</span> },
  
  // ML & Data Science
  { name: 'scikit-learn', category: 'ml', icon: <span className="text-blue-400 font-bold font-mono text-[7px] mr-1.5 bg-blue-400/10 px-1 rounded">SKL</span> },
  { name: 'Pandas', category: 'ml', icon: <span className="text-indigo-400 font-bold font-mono text-[8px] mr-1.5 bg-indigo-400/10 px-1.5 rounded">PD</span> },
  { name: 'NumPy', category: 'ml', icon: <span className="text-cyan-500 font-bold font-mono text-[8px] mr-1.5 bg-cyan-500/10 px-1 rounded">NP</span> },
  { name: 'Matplotlib', category: 'ml', icon: <span className="text-green-400 font-bold font-mono text-[8px] mr-1.5 bg-green-400/10 px-1 rounded">MP</span> },
  { name: 'Seaborn', category: 'ml', icon: <span className="text-rose-400 font-bold font-mono text-[8px] mr-1.5 bg-rose-400/10 px-1 rounded">SB</span> },
  { name: 'Power BI', category: 'ml', icon: <span className="text-amber-500 font-bold font-mono text-[8px] mr-1.5 bg-amber-500/10 px-1 rounded">BI</span> },
  { name: 'Random Forest', category: 'ml', icon: <span className="text-green-400 font-bold font-mono text-[8px] mr-1.5 bg-green-400/10 px-1 rounded">RF</span> },
  { name: 'Logistic Regression', category: 'ml', icon: <span className="text-blue-400 font-bold font-mono text-[8px] mr-1.5 bg-blue-400/10 px-1 rounded">LR</span> },
  { name: 'SVM', category: 'ml', icon: <span className="text-purple-400 font-bold font-mono text-[8px] mr-1.5 bg-purple-400/10 px-1 rounded">SVM</span> },
  
  // Dev Tools
  { name: 'Git', category: 'tools', icon: <span className="text-orange-600 font-bold font-mono text-[8px] mr-1.5 bg-orange-600/10 px-1 rounded">GT</span> },
  { name: 'GitHub', category: 'tools', icon: <span className="text-slate-300 font-bold font-mono text-[8px] mr-1.5 bg-slate-300/10 px-1 rounded">GH</span> },
  { name: 'Postman', category: 'tools', icon: <span className="text-orange-500 font-bold font-mono text-[8px] mr-1.5 bg-orange-500/10 px-1 rounded">PM</span> },
  { name: 'VS Code', category: 'tools', icon: <span className="text-blue-400 font-bold font-mono text-[8px] mr-1.5 bg-blue-400/10 px-1 rounded">VS</span> },
  { name: 'Jupyter', category: 'tools', icon: <span className="text-amber-500 font-bold font-mono text-[8px] mr-1.5 bg-amber-500/10 px-1 rounded">JN</span> },
  { name: 'Power BI', category: 'tools', icon: <span className="text-yellow-400 font-bold font-mono text-[8px] mr-1.5 bg-yellow-400/10 px-1 rounded">BI</span> },
  { name: 'Teamwork', category: 'skills', icon: <span className="text-green-300 font-bold font-mono text-[8px] mr-1.5 bg-green-300/10 px-1 rounded">TW</span> },
  { name: 'Problem Solving', category: 'skills', icon: <span className="text-blue-300 font-bold font-mono text-[8px] mr-1.5 bg-blue-300/10 px-1 rounded">PS</span> },
  { name: 'Communication', category: 'skills', icon: <span className="text-cyan-300 font-bold font-mono text-[8px] mr-1.5 bg-cyan-300/10 px-1 rounded">COM</span> },
  { name: 'Leadership', category: 'skills', icon: <span className="text-orange-300 font-bold font-mono text-[8px] mr-1.5 bg-orange-300/10 px-1 rounded">LD</span> },
  { name: 'Time Management', category: 'skills', icon: <span className="text-purple-300 font-bold font-mono text-[8px] mr-1.5 bg-purple-300/10 px-1 rounded">TM</span> },
  { name: 'Critical Thinking', category: 'skills', icon: <span className="text-rose-300 font-bold font-mono text-[8px] mr-1.5 bg-rose-300/10 px-1 rounded">CT</span> },
  { name: 'Agile Methodologies', category: 'skills', icon: <span className="text-indigo-300 font-bold font-mono text-[8px] mr-1.5 bg-indigo-300/10 px-1 rounded">AG</span> },
  { name: 'Adaptability', category: 'skills', icon: <span className="text-pink-400 font-bold font-mono text-[8px] mr-1.5 bg-pink-400/10 px-1 rounded">AD</span> },
  { name: 'Creativity', category: 'skills', icon: <span className="text-yellow-400 font-bold font-mono text-[8px] mr-1.5 bg-yellow-400/10 px-1 rounded">CR</span> },
  { name: 'Attention to Detail', category: 'skills', icon: <span className="text-cyan-400 font-bold font-mono text-[8px] mr-1.5 bg-cyan-400/10 px-1 rounded">ATD</span> },
  { name: 'Collaboration', category: 'skills', icon: <span className="text-green-400 font-bold font-mono text-[8px] mr-1.5 bg-green-400/10 px-1 rounded">CL</span> },
  { name: 'Work Ethic', category: 'skills', icon: <span className="text-orange-400 font-bold font-mono text-[8px] mr-1.5 bg-orange-400/10 px-1 rounded">WE</span> },
  { name: 'Emotional Intelligence', category: 'skills', icon: <span className="text-blue-400 font-bold font-mono text-[8px] mr-1.5 bg-blue-400/10 px-1 rounded">EI</span> },
  { name: 'Conflict Resolution', category: 'skills', icon: <span className="text-red-400 font-bold font-mono text-[8px] mr-1.5 bg-red-400/10 px-1 rounded">CRS</span> }
];

export const TechStack = () => {
  const techStack = techItems.filter(item => item.category !== 'skills');
  const softSkills = techItems.filter(item => item.category === 'skills');

  return (
    <>
      <section id="techstack" className="py-24 px-4 relative max-w-5xl mx-auto border-t border-white/5 overflow-hidden">
        {/* Mesh grid background */}
        <div className="absolute inset-0 grid-mesh opacity-20 pointer-events-none" />

        {/* Section Header */}
        <div className="flex flex-col items-center mb-16 relative z-10">
          <h2 className="cinematic-header text-4xl sm:text-6xl text-white text-center">
            Tech <span className="text-stroke-title uppercase">Stack</span>
          </h2>
          <div className="w-8 h-[2px] bg-gradient-to-r from-cyan-400 to-indigo-500 mt-4" />
        </div>

        {/* Pill cloud container */}
        <div className="relative z-10 flex flex-wrap gap-3.5 justify-center max-w-4xl mx-auto px-4">
          {techStack.map((tech, idx) => (
            <motion.div
              key={tech.name + '-' + tech.category}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.03 }}
              whileHover={{ scale: 1.05, y: -2 }}
              className="flex items-center gap-2.5 px-4.5 py-2.5 rounded-full bg-black/80 border border-white/10 hover:border-cyan-500/40 transition-all duration-300 cursor-pointer shadow-lg select-none group hover:shadow-cyan-950/30"
            >
              {tech.icon}
              <span className="text-[10px] sm:text-xs font-bold text-slate-300 group-hover:text-white transition-colors tracking-wide">
                {tech.name}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Soft Skills Section */}
      <section id="softskills" className="py-16 px-4 relative max-w-5xl mx-auto border-t border-white/5 overflow-hidden">
        <div className="flex flex-col items-center mb-10 relative z-10">
          <span className="text-[10px] text-cyan-400 font-mono tracking-widest uppercase mb-2">
            // soft skills
          </span>
          <h2 className="cinematic-header text-3xl sm:text-5xl text-white text-center">
            Soft <span className="text-stroke-title uppercase">Skills</span>
          </h2>
          <div className="w-8 h-[2px] bg-gradient-to-r from-cyan-400 to-indigo-500 mt-4" />
        </div>
        <div className="relative z-10 flex flex-wrap gap-3.5 justify-center max-w-4xl mx-auto px-4">
          {softSkills.map((skill, idx) => (
            <motion.div
              key={skill.name + '-' + skill.category}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.03 }}
              whileHover={{ scale: 1.05, y: -2 }}
              className="flex items-center gap-2.5 px-4.5 py-2.5 rounded-full bg-black/80 border border-white/10 hover:border-cyan-500/40 transition-all duration-300 cursor-pointer shadow-lg select-none group hover:shadow-cyan-950/30"
            >
              {skill.icon}
              <span className="text-[10px] sm:text-xs font-bold text-slate-300 group-hover:text-white transition-colors tracking-wide">
                {skill.name}
              </span>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}

export default TechStack;

