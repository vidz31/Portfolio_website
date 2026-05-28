import React from 'react';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { SpotlightCard } from '../components/ui/SpotlightCard';

export const ResumeDownload = () => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/Vidhi_Trivedi_Resume_Final.pdf';
    link.download = 'Vidhi_Trivedi_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="resume" className="py-24 px-4 relative max-w-5xl mx-auto border-t border-white/5 overflow-hidden">
      {/* Grid mesh background */}
      <div className="absolute inset-0 grid-mesh opacity-20 pointer-events-none" />

      {/* Section Header */}
      <div className="flex flex-col items-center mb-16 relative z-10">
        <h2 className="cinematic-header text-4xl sm:text-6xl text-white text-center">
          My <span className="text-stroke-title uppercase">Resume</span>
        </h2>
        <div className="w-8 h-[2px] bg-gradient-to-r from-cyan-400 to-indigo-500 mt-4" />
      </div>

      {/* Resume Content */}
      <div className="relative z-10 max-w-3xl mx-auto">
        <SpotlightCard className="p-8 rounded-2xl border border-white/5 hover:border-cyan-500/10 transition-all duration-300 bg-[#03040c]/85">
          <div className="flex flex-col gap-6">
            {/* ATS-Friendly Description */}
            <div className="flex flex-col gap-4">
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-semibold">
                Results-driven Computer Science undergraduate with hands-on experience in full-stack web development, machine learning, and AI-powered application design. Demonstrated ability to architect and deliver end-to-end software solutions — from RESTful APIs and responsive UIs to predictive ML models and data analytics dashboards.
              </p>
              
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-widest text-cyan-400">Key Experience:</h3>
                <ul className="text-xs text-slate-400 space-y-1.5 font-medium">
                  <li>• <span className="text-slate-300">Junior Training Coordinator</span> — Training & Placement Cell, MSU Baroda (Jul 2025 - Present)</li>
                  <li>• <span className="text-slate-300">Full-Stack Development</span> — React, Node.js, Express.js, ASP.NET Core, MongoDB, SQL Server</li>
                  <li>• <span className="text-slate-300">Machine Learning & AI</span> — Python, scikit-learn, Pandas, NumPy, Matplotlib, Power BI</li>
                  <li>• <span className="text-slate-300">Education</span> — B.E. Computer Science (9.14 CGPA), Diploma (90.76%)</li>
                </ul>
              </div>
            </div>

            {/* Download Button */}
            <div className="flex justify-center pt-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleDownload}
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold uppercase tracking-widest rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/35 border border-indigo-500/25 cursor-pointer"
              >
                Download PDF Resume <Download className="w-4 h-4" />
              </motion.button>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
};

export default ResumeDownload;
