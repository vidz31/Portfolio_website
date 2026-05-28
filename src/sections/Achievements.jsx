import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Code2 } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { SpotlightCard } from '../components/ui/SpotlightCard';

const achievementsData = [
  {
    title: 'IntelliHack 2025',
    category: 'hackathon',
    issuer: 'IEEE SB DA-IICT',
    desc: 'Competed with teams to build innovative AI-driven tools, solving real-world challenges in intensive sprint limits.',
    icon: <Trophy className="w-5 h-5 text-yellow-400" />
  },
  {
    title: 'AI Innovation Challenge – Gujarat 2026',
    category: 'hackathon',
    issuer: 'IBM SkillsBuild & CSRBOX',
    desc: 'Designed and deployed machine learning prototypes addressing regional civic challenges.',
    icon: <Trophy className="w-5 h-5 text-indigo-400" />
  },
  {
    title: 'Gen AI Exchange Hackathon',
    category: 'hackathon',
    issuer: 'Google',
    desc: 'Explored generative neural networks and APIs to build context-aware document systems.',
    icon: <Trophy className="w-5 h-5 text-cyan-400" />
  }
];

const leetcodeData = [
  { name: 'Easy Problems', value: 103, color: '#10b981' },
  { name: 'Medium Problems', value: 90, color: '#eab308' },
  { name: 'Hard Problems', value: 10, color: '#ef4444' }
];

const totalSolved = leetcodeData.reduce((sum, item) => sum + item.value, 0);

export const Achievements = () => {
  return (
    <section id="achievements" className="py-28 px-4 relative max-w-5xl mx-auto border-t border-white/5 overflow-hidden">
      {/* Mesh grid background */}
      <div className="absolute inset-0 grid-mesh opacity-20 pointer-events-none" />

      {/* Section Title */}
      <div className="flex flex-col items-center mb-16 relative z-10">
        <h2 className="cinematic-header text-4xl sm:text-6xl text-white text-center">
          Hackathons &amp; <span className="text-stroke-title uppercase">DSA</span>
        </h2>
        <div className="w-8 h-[2px] bg-gradient-to-r from-cyan-400 to-indigo-500 mt-4" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
        {/* Left column: Achievements list */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {achievementsData.map((item, idx) => (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              key={item.title}
            >
              <SpotlightCard className="p-5 flex items-start gap-4 hover:border-cyan-500/10 transition-all duration-300">
                <div className="p-2.5 bg-white/5 border border-white/5 rounded-xl shrink-0">
                  {item.icon}
                </div>
                <div>
                  <div className="flex justify-between items-center flex-wrap gap-2 mb-1">
                    <h3 className="text-xs sm:text-sm font-extrabold text-white uppercase tracking-wide">
                      {item.title}
                    </h3>
                    <span className="text-[7px] font-bold uppercase tracking-widest text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded font-mono shrink-0">
                      {item.category}
                    </span>
                  </div>
                  <p className="text-[10px] sm:text-xs text-slate-400 leading-relaxed mb-1 font-sans">
                    {item.desc}
                  </p>
                  <span className="text-[8px] font-extrabold text-slate-500 uppercase tracking-widest font-mono">
                    Issued by {item.issuer}
                  </span>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Right column: LeetCode Chart */}
        <div className="lg:col-span-5 flex flex-col">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full h-full glass-card border border-white/5 rounded-2xl p-6 flex flex-col items-center justify-center min-h-[380px]"
          >
            <h3 className="text-sm font-black text-white mb-1.5 flex items-center gap-2 font-syne uppercase tracking-wider">
              <Code2 className="w-5 h-5 text-cyan-400" /> LeetCode Analytics
            </h3>
            <p className="text-[8px] text-slate-500 uppercase tracking-widest font-bold font-mono mb-4">
              DSA Problem Practice
            </p>

            <div className="relative w-full h-[200px] flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={leetcodeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {leetcodeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ background: '#03040c', borderColor: 'rgba(255,255,255,0.05)', borderRadius: '8px', color: '#fff', fontSize: '10px' }} 
                  />
                </PieChart>
              </ResponsiveContainer>
              
              {/* Center Counter overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-2xl font-black text-white font-mono">{totalSolved}</span>
                <span className="text-[7px] uppercase font-bold text-slate-500 tracking-widest font-mono">Solved</span>
              </div>
            </div>

            {/* Custom Legend */}
            <div className="flex gap-4 justify-center mt-6">
              {leetcodeData.map((item) => (
                <div key={item.name} className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-[9px] font-bold text-slate-400 font-mono">
                    {item.name.split(' ')[0]}: <span className="text-white">{item.value}</span>
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
