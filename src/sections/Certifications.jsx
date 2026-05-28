import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import { SpotlightCard } from '../components/ui/SpotlightCard';

const certificationsData = [
  {
    title: 'TCS iON Career Edge – Young Professional',
    issuer: 'TCS iON',
    date: '2025',
    skills: ['Communication', 'Business Etiquette', 'Management'],
    credentialUrl: '#'
  },
  {
    title: 'Data Science – Mastering the Fundamentals',
    issuer: 'Scaler',
    date: '2025',
    skills: ['Data Cleansing', 'Statistical Testing', 'Hypothesis Testing'],
    credentialUrl: '#'
  },
  {
    title: 'Turning Data into Decisions using Python',
    issuer: 'IBM',
    date: '2025',
    skills: ['Predictive Modeling', 'Pandas & NumPy', 'Scikit-Learn'],
    credentialUrl: '#'
  },
  {
    title: 'Getting Started with ML Algorithms',
    issuer: 'Simplilearn',
    date: '2025',
    skills: ['Supervised Learning', 'Regression Models', 'Random Forest'],
    credentialUrl: '#'
  },
  {
    title: 'EDA & Data Visualization',
    issuer: 'Scaler',
    date: '2025',
    skills: ['Matplotlib & Seaborn', 'Data Analysis', 'Plotting Insights'],
    credentialUrl: '#'
  }
];

export const Certifications = () => {
  return (
    <section id="certifications" className="py-24 px-4 relative max-w-5xl mx-auto border-t border-white/5 overflow-hidden">
      {/* Mesh grid background */}
      <div className="absolute inset-0 grid-mesh opacity-20 pointer-events-none" />

      {/* Section Title */}
      <div className="flex flex-col items-center mb-16 relative z-10">
        <h2 className="cinematic-header text-4xl sm:text-6xl text-white text-center">
          Verified <span className="text-stroke-title uppercase">Certificates</span>
        </h2>
        <div className="w-8 h-[2px] bg-gradient-to-r from-cyan-400 to-indigo-500 mt-4" />
      </div>

      {/* Certificates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
        {certificationsData.map((cert, idx) => (
          <motion.div
            key={cert.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            whileHover={{ y: -4 }}
            className="flex h-full"
          >
            <SpotlightCard className="p-6 rounded-2xl flex flex-col justify-between hover:border-cyan-500/25 transition-all duration-300 w-full group">
              <div>
                {/* Header Icon & Issuer */}
                <div className="flex justify-between items-center mb-4">
                  <div className="p-2 bg-gradient-to-tr from-cyan-500/10 to-indigo-500/10 border border-cyan-500/20 text-cyan-400 rounded-xl group-hover:scale-105 transition-transform">
                    <Award className="w-5 h-5" />
                  </div>
                  <span className="text-[8px] font-extrabold uppercase tracking-widest font-mono text-slate-500 bg-white/5 px-2.5 py-0.5 rounded-full border border-white/5">
                    {cert.date}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xs sm:text-sm font-extrabold text-white uppercase tracking-wide mb-1.5 font-syne group-hover:text-cyan-400 transition-colors leading-snug">
                  {cert.title}
                </h3>
                
                {/* Issuer */}
                <div className="text-[9px] font-bold text-indigo-400 uppercase tracking-widest font-mono mb-4">
                  Issued by {cert.issuer}
                </div>
              </div>

              {/* Skills Tag Cloud & Action Button */}
              <div>
                <div className="flex flex-wrap gap-1 mb-5">
                  {cert.skills.map((skill) => (
                    <span 
                      key={skill} 
                      className="text-[8px] bg-slate-900 border border-white/5 text-slate-400 px-2 py-0.5 rounded font-mono font-semibold"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                
                <a
                  href={cert.credentialUrl}
                  className="inline-flex items-center gap-1.5 text-[8px] font-extrabold uppercase tracking-widest text-slate-500 group-hover:text-white transition-colors font-mono"
                >
                  Verify Credential <ExternalLink className="w-3 h-3 text-slate-600 group-hover:text-cyan-400 transition-colors" />
                </a>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;
