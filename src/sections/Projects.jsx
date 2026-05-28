import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowUpRight, 
  ExternalLink, 
  Sparkles, 
  X, 
  CheckCircle, 
  Cpu, 
  Server, 
  Shield, 
  BookOpen, 
  Terminal, 
  Layers, 
  TrendingUp 
} from 'lucide-react';
import { SpotlightCard } from '../components/ui/SpotlightCard';

const projectsData = [
  {
    id: 'smartcitizenhub',
    title: 'SMARTCITIZENHUB',
    subtitle: 'AI-Driven Civic Intelligence Platform',
    category: 'Full Stack + AI + Civic Tech',
    filterTag: 'ai-analytics',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Cloudinary', 'Python AI Pipeline'],
    challenge: 'Local governments lack real-time, geotagged civic feedback systems, causing inefficient waste management and delayed issue resolution.',
    solution: 'A crowdsourced civic reporting platform with AI-powered issue detection and prioritization workflows.',
    architecture: 'MERN stack architecture utilizing REST APIs, client-side Geolocation tracking, a Python AI image analysis pipeline, Cloudinary media upload, and a dedicated admin resolution dashboard.',
    features: [
      'Geo-tagged complaint reporting for high-accuracy localization.',
      'AI-based issue categorization and image processing.',
      'Real-time status updates and citizen feedback loop.',
      'Citizen reporting dashboard and government admin panel.',
      'Priority-based issue escalation workflows.'
    ],
    scalability: 'Horizontally scalable Express server, containerized python worker processes for processing heavy image workloads asynchronously, and indexing optimization on MongoDB geotagged coordinates.',
    security: 'JWT authentication for admin and citizens, secure file upload signature validation, role-based API route protection, and sanitized inputs to prevent injection attacks.',
    futureScope: 'Integration with municipal IoT sensors for automated garbage bin level detection and public transport delay reports.',
    aiIntegration: 'Python-based Computer Vision API running YOLO/CNN model for waste pile detection, image quality filtering, and severity ranking.',
    engineeringDecisions: 'Chose a decoupled Python AI API from the Node.js backend to allow independent scaling of compute-heavy deep learning processes without blocking the main event loop.',
    github: 'https://github.com/vidz31',
    demoUrl: 'https://github.com/vidz31',
    standout: 'This looks like a real startup product, not a college CRUD project.'
  },
  {
    id: 'skillnavigator',
    title: 'SKILLNAVIGATOR',
    subtitle: 'AI-Powered Career Guidance Platform',
    category: 'AI + CareerTech',
    filterTag: 'ai-analytics',
    tech: ['C#', 'ASP.NET Core 8', 'React.js', 'SQL Server', 'SignalR', 'JWT Authentication'],
    challenge: 'Students struggle with fragmented career guidance, unclear roadmaps, and lack of personalized mentorship.',
    solution: 'AI-powered roadmap generator with live mentoring and skill recommendation system.',
    architecture: 'ASP.NET Core backend serving REST APIs, React frontend client, real-time WebSocket communication via SignalR, secure JWT authentication, and SQL relational data models.',
    features: [
      'AI career path recommendations matching skills to roles.',
      'Real-time mentor chat interfaces using SignalR hubs.',
      'Personalized dynamic roadmap generation engine.',
      'Automated resume analysis and skill-gap tracking tools.',
      'Role-based dashboards for students, mentors, and administrators.'
    ],
    scalability: 'SignalR hubs scaled out using Redis backplane. SQL Server queries optimized with appropriate non-clustered indexing on student and mentor matches.',
    security: 'Role-based access control (RBAC) with JWT tokens. Cross-Origin Resource Sharing (CORS) security guidelines. Passwords hashed using BCrypt.',
    aiIntegration: 'NLP models analyzing user-submitted resumes against industry job descriptions to identify skill gaps and generate optimal dynamic roadmaps.',
    engineeringDecisions: 'Selected ASP.NET Core for its enterprise-level stability, strong typing, and superior performance handling real-time SignalR connections at scale.',
    futureScope: 'Adding automatic verification of mentor credentials using LinkedIn OAuth and automated API verification.',
    standout: 'Designed with enterprise architecture and real-time synchronization in mind.',
    github: 'https://github.com/vidz31',
    demoUrl: 'https://github.com/vidz31'
  },
  {
    id: 'assetify',
    title: 'ASSETIFY',
    subtitle: 'Digital Asset Management & Investment Education Platform',
    category: 'FinTech / WealthTech',
    filterTag: 'fintech',
    tech: ['JavaScript', 'React', 'Finance APIs', 'Charts & Analytics', 'Tailwind CSS', 'Recharts'],
    challenge: 'Novice investors struggle to track diverse asset classes in one location while simultaneously building the financial literacy required to avoid costly mistakes.',
    solution: 'A comprehensive wealth tracker combining unified asset analytics with interactive financial literacy modules and ROI dashboards.',
    architecture: 'React client fetching financial market data via REST endpoints, processing historical trends on the client side, and rendering interactive performance analytics.',
    features: [
      'Portfolio management tracking diverse asset categories.',
      'Asset tracking with historic value graphing.',
      'Comprehensive investment education modules.',
      'AI-driven wealth insights and ROI analytics.',
      'Financial literacy dashboard with modular scorecards.'
    ],
    scalability: 'Client-side state caching to minimize redundant API calls, and lazy loading of resource-heavy charting libraries.',
    security: 'LocalStorage encryption for client-side configuration, strict input sanitization on transaction loggers, and zero persistence of actual credentials.',
    aiIntegration: 'Personalized wealth insight recommendations based on user risk profiles and historic portfolio diversifications.',
    engineeringDecisions: 'Implemented Recharts for lightweight SVG charting, giving smooth rendering of portfolio trends across all screen dimensions.',
    futureScope: 'Integration with actual brokerage APIs (like Plaid) to automate transaction syncing and asset updates.',
    standout: 'This aligns extremely well with wealth building and FinTech literacy interests.',
    github: 'https://github.com/vidz31/Assetify',
    demoUrl: 'https://github.com/vidz31/Assetify'
  },
  {
    id: 'gstraiq',
    title: 'GSTRAIQ',
    subtitle: 'Smart GST Analytics & Compliance Platform',
    category: 'FinTech + Compliance',
    filterTag: 'fintech',
    tech: ['JavaScript', 'React', 'Node.js', 'Express', 'Chart.js', 'Tailwind CSS'],
    challenge: 'Small business owners spend hours parsing complex invoice tax codes and manually calculating GST compliance metrics.',
    solution: 'An analytics dashboard that parses invoices, calculates tax liability automatically, and generates compliance audits.',
    architecture: 'React application integrating an Express tax-calculation API, generating real-time analytics graphs, and exportable PDF summaries.',
    features: [
      'Automated GST invoice analysis.',
      'Smart tax calculation engines.',
      'Active compliance dashboard views.',
      'Formatted analytics reports and file generation.',
      'Strategic business tax-saving insights.'
    ],
    scalability: 'Optimized client-side calculations and batch-processing endpoints for handling thousands of invoices in single uploads.',
    security: 'Fully sandboxed execution of invoice parsers, secure HTTPS-only session protocols, and data minimization protocols.',
    aiIntegration: 'Regex and rule-based heuristic parsing engines that auto-extract tax rate tags and HSN numbers from invoice metadata.',
    engineeringDecisions: 'Opted for Node.js backend pipelines due to rapid JSON object parsing speeds and quick integration with PDF/Excel exporter libraries.',
    futureScope: 'Adding optical character recognition (OCR) via Tesseract.js to let users upload photo invoices directly.',
    standout: 'Directly addresses real compliance paint points for SMEs.',
    github: 'https://github.com/vidz31/GSTraIQ',
    demoUrl: 'https://github.com/vidz31/GSTraIQ'
  },
  {
    id: 'habitsphere',
    title: 'HABITSPHERE',
    subtitle: 'AI Habit Tracker & Predictor',
    category: 'AI & ML',
    filterTag: 'ai-analytics',
    tech: ['Python', 'Random Forest', 'Pandas', 'NumPy', 'Scikit-learn', 'Flask'],
    challenge: 'Standard habit trackers only log past data without predicting adherence failure or offering actionable behavioral modifications.',
    solution: 'A daily routine tracker that analyzes historic routines and outputs daily performance prediction scores alongside customized adjustment tips.',
    architecture: 'Python Flask backend analyzing log history. Uses Pandas for data wrangling, Scikit-learn for modeling (Random Forest classification), and displays results in a customized UI dashboard.',
    features: [
      'Personalized routine suggestions matching current lifestyle parameters.',
      'Interactive Analytics dashboard detailing compliance trends.',
      'Habit Compliance Prediction using a trained Random Forest model.'
    ],
    scalability: 'Decoupled ML execution pool running scheduled batch prediction jobs for users, minimizing active DB overhead.',
    security: 'Local user data anonymization before feature extraction, and secure session management.',
    aiIntegration: 'Custom-trained Random Forest Classifier predicting habit adherence probability based on temporal and contextual features.',
    engineeringDecisions: 'Chose Python\'s Scikit-learn for rapid modeling velocity and Pandas for high-speed feature engineering.',
    futureScope: 'Integrating with calendar APIs to automatically suggest routine modifications based on schedule conflicts.',
    standout: 'A data-driven approach to behavioral habit building.',
    github: 'https://github.com/vidz31',
    demoUrl: 'https://github.com/vidz31'
  },
  {
    id: 'autorent',
    title: 'AUTORENT',
    subtitle: 'Modern Vehicle Rental Marketplace',
    category: 'Full Stack Marketplace',
    filterTag: 'marketplaces',
    tech: ['JavaScript', 'MongoDB', 'Express.js', 'React', 'Node.js', 'Tailwind CSS'],
    challenge: 'Existing vehicle rental solutions are rigid, lack real-time availability checks, and are difficult for fleet owners to customize.',
    solution: 'A full-stack vehicle marketplace that enables seamless scheduling, admin overrides, and real-time availability tracking.',
    architecture: 'MERN stack setup with double-booked scheduling safety logic, secure auth routes, and administrative views to manage active vehicle fleets.',
    features: [
      'Comprehensive vehicle listings with active search filtering.',
      'JWT Authentication and session tokens.',
      'Real-time booking and scheduling system.',
      'Availability management safety constraints.',
      'Payment-ready architecture for external gateways.',
      'Admin dashboard for fleet metrics.'
    ],
    scalability: 'Optimized MongoDB query indexes on date ranges to perform lightning-fast checks for overlapping vehicle bookings.',
    security: 'Session management using HttpOnly cookies, CSRF protection, and role-based endpoints (User vs Fleet Manager).',
    aiIntegration: 'Simple ML-based pricing calculator adjusting rental rates dynamically based on demand, seasonal trends, and vehicle category.',
    engineeringDecisions: 'Utilized a unified JavaScript stack (MERN) to accelerate development velocity and enable shared type definitions and schema helpers.',
    futureScope: 'Incorporating Stripe API for complete online payment processing and automated damage security deposits.',
    standout: 'A fully functional end-to-end marketplace design.',
    github: 'https://github.com/vidz31/AutoRent',
    demoUrl: 'https://github.com/vidz31/AutoRent'
  },
  {
    id: 'legal-guide',
    title: 'LEGAL GUIDE',
    subtitle: 'AI-Assisted Legal Guidance Platform',
    category: 'LegalTech + AI',
    filterTag: 'ai-analytics',
    tech: ['JavaScript', 'React', 'Python', 'FastAPI', 'OpenAI API', 'LlamaIndex'],
    challenge: 'Standard citizens find legal procedures intimidating and expensive, leaving them vulnerable due to a lack of basic legal comprehension.',
    solution: 'A conversational LegalTech helper that breaks down complex legal concepts, matches them with official statutes, and guides document generation.',
    architecture: 'React frontend talking to a Python FastAPI gateway, utilizing retrieval-augmented generation (RAG) to query legal databases and serve context-aware answers.',
    features: [
      'Interactive conversational legal chatbot.',
      'Structured legal document generator.',
      'Intelligent law categorization and indexing.',
      'AI-powered query resolution for complex prompts.',
      'Context-aware case analysis assistance.'
    ],
    scalability: 'Redis-based session caching for conversational states and connection pooling for the Vector Database.',
    security: 'Full encryption of private case details, prompt engineering to prevent jailbreaks, and strong disclaimer injections.',
    aiIntegration: 'Leverages GPT-based models with custom vector embeddings to perform semantic search across regional legal codes and acts.',
    engineeringDecisions: 'Chose FastAPI for the python backend to achieve high throughput and native async support while interfacing with AI/LLM libraries.',
    futureScope: 'Dynamic document building that produces legally formatted drafts based on chat conversations.',
    standout: 'Deployed live with a real-world user base and query history.',
    github: 'https://github.com/vidz31/legal-guide',
    demoUrl: 'https://github.com/vidz31/legal-guide'
  },
  {
    id: 'talenttrade',
    title: 'TALENTTRADE',
    subtitle: 'Professional Mentorship & Skill Matching System',
    category: 'Skill Exchange Marketplace',
    filterTag: 'marketplaces',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Tailwind CSS'],
    challenge: 'High-quality professional guidance is often gatekept by expensive course subscriptions, preventing early-career professionals from exchanging knowledge directly.',
    solution: 'A peer-to-peer matching network that pairs industry professionals for reciprocal skills exchange and mutual career mentoring.',
    architecture: 'React client with modular match recommendation cards, Express.js API matching algorithms, and MongoDB storage for profile skills indexing.',
    features: [
      'Profile search and customization widgets.',
      'Algorithmic match recommendations based on skills.',
      'Built-in secure chat channels.',
      'Calendar booking system for mentoring coordination.',
      'User rating and feedback systems.'
    ],
    scalability: 'Indexed MongoDB querying on matching categories; lightweight state and asynchronous notification dispatch.',
    security: 'CSRF tokens, secure JWT tokens for peer matches, and payload validation validation.',
    aiIntegration: 'Skill affinity scoring algorithm matching profile supply-demand metrics.',
    engineeringDecisions: 'Chose REST architecture over WebSockets for matching scheduling since interactions do not require sub-second synchronization.',
    futureScope: 'Adding automated video room creation via daily.co API.',
    standout: 'A peer professional matchmaking network for learning exchange.',
    github: 'https://github.com/vidz31',
    demoUrl: 'https://github.com/vidz31'
  },
  {
    id: 'skillsbarter',
    title: 'SKILLSBARTER',
    subtitle: 'Live Peer Skill-Sharing Platform',
    category: 'Peer Learning System',
    filterTag: 'marketplaces',
    tech: ['JavaScript', 'React', 'Node.js', 'Express', 'Socket.io', 'MongoDB'],
    challenge: 'Active learners need immediate, real-time collaboration tools (chat, collaborative notes) to share and barter skills interactively.',
    solution: 'A highly interactive peer skill bartering portal with real-time room chats and virtual study sessions.',
    architecture: 'React client featuring real-time socket channels powered by Socket.io, backed by an Express server and MongoDB storage for persistent chat transcripts.',
    features: [
      'Live chat lobbies with WebSockets.',
      'Real-time whiteboards and collaboration tools.',
      'Barter session scheduling coordination.',
      'Active study rooms with collaborative notes.'
    ],
    scalability: 'Event-driven message broadcasting scaled via Socket.io clusters.',
    security: 'Input sanitization, encrypted socket connections, and spam-filtering guards.',
    aiIntegration: 'Session compatibility algorithm mapping learning styles.',
    engineeringDecisions: 'Implemented Socket.io for immediate synchronization of shared bartering board states during live learning sessions.',
    futureScope: 'Enhancing with a decentralized token barter credit system.',
    standout: 'Interactive learning workspaces for direct skill sharing.',
    github: 'https://github.com/vidz31',
    demoUrl: 'https://github.com/vidz31'
  }
];

export const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeTab, setActiveTab] = useState('core'); // 'core', 'system', 'readiness'

  const handleProjectClick = (project) => {
    setSelectedProject(project);
    setActiveTab('core');
  };

  return (
    <section id="projects" className="py-28 px-4 relative max-w-6xl mx-auto border-t border-white/5">
      {/* Section Title */}
      <div className="flex flex-col items-center mb-16">
        <h2 className="cinematic-header text-4xl sm:text-6xl text-white text-center">
          Featured <span className="text-stroke-title uppercase">Projects</span>
        </h2>
        <div className="w-8 h-[2px] bg-gradient-to-r from-indigo-500 to-purple-500 mt-4" />
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projectsData.map((project, idx) => (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            key={project.id}
            onClick={() => handleProjectClick(project)}
            className="cursor-pointer"
          >
              <SpotlightCard className="p-6 min-h-[260px] h-full flex flex-col justify-between group hover:scale-[1.01] transition-transform duration-300">
                {/* Header */}
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[9px] font-bold uppercase tracking-widest text-indigo-400 flex items-center gap-1.5 font-mono">
                      <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> {project.category}
                    </span>
                    <ArrowUpRight className="w-4.5 h-4.5 text-slate-500 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 font-syne uppercase tracking-wide group-hover:text-indigo-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {project.subtitle}
                  </p>
                </div>

                {/* Bottom stack */}
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tech.slice(0, 5).map((t) => (
                      <span
                        key={t}
                        className="text-[9px] bg-white/5 border border-white/5 text-slate-300 px-2.5 py-0.5 rounded font-mono font-bold"
                      >
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 5 && (
                      <span className="text-[9px] bg-white/5 border border-white/5 text-indigo-400 px-2.5 py-0.5 rounded font-mono font-bold">
                        +{project.tech.length - 5} More
                      </span>
                    )}
                  </div>
                  
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-indigo-400 group-hover:underline flex items-center gap-1">
                    Inspect Case Study
                  </span>
                </div>
              </SpotlightCard>
            </motion.div>
        ))}
      </div>

      {/* Case Study Detailed Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />

            {/* Modal Container */}
            <motion.div
              initial={{ scale: 0.95, y: 15, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 15, opacity: 0 }}
              transition={{ type: 'spring', duration: 0.4 }}
              className="relative w-full max-w-2xl h-[85vh] max-h-[85vh] glass-card border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col z-[101]"
            >
              {/* Header */}
              <div className="bg-[#03040c]/90 px-6 py-4 flex items-center justify-between border-b border-white/5">
                <div>
                  <div className="text-[9px] font-bold uppercase tracking-widest text-indigo-400 font-mono">
                    {selectedProject.category}
                  </div>
                  <h4 className="text-base font-bold text-white font-syne uppercase tracking-wider">
                    {selectedProject.title}
                  </h4>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-1 rounded-full hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6 text-xs text-slate-300">
                {/* Tabs Selector */}
                <div className="flex border-b border-white/5 mb-2">
                  {[
                    { id: 'core', label: 'Core Study', icon: BookOpen },
                    { id: 'system', label: 'System Design', icon: Layers },
                    { id: 'readiness', label: 'Enterprise Readiness', icon: Shield }
                  ].map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex-1 py-3 px-2 flex items-center justify-center gap-1.5 border-b-2 text-[9px] font-bold uppercase tracking-widest transition-all ${
                          activeTab === tab.id
                            ? 'border-indigo-500 text-white bg-indigo-500/5'
                            : 'border-transparent text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {/* Tab content conditional rendering */}
                {activeTab === 'core' && (
                  <div className="flex flex-col gap-6">
                    {/* Challenge & Solution */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="bg-rose-950/10 border border-rose-500/10 p-4 rounded-xl">
                        <div className="flex items-center gap-1.5 text-rose-400 font-bold mb-2 uppercase tracking-widest text-[9px] font-mono">
                          <Cpu className="w-4 h-4" /> The Challenge
                        </div>
                        <p className="leading-relaxed text-slate-300">{selectedProject.challenge}</p>
                      </div>

                      <div className="bg-emerald-950/10 border border-emerald-500/10 p-4 rounded-xl">
                        <div className="flex items-center gap-1.5 text-emerald-400 font-bold mb-2 uppercase tracking-widest text-[9px] font-mono">
                          <CheckCircle className="w-4 h-4" /> The Solution
                        </div>
                        <p className="leading-relaxed text-slate-300">{selectedProject.solution}</p>
                      </div>
                    </div>

                    {/* Features Accomplishments */}
                    <div>
                      <div className="text-[9px] uppercase font-bold text-slate-500 tracking-widest font-mono mb-3">Key Features & Accomplishments</div>
                      <ul className="flex flex-col gap-2.5">
                        {selectedProject.features.map((feat) => (
                          <li key={feat} className="flex gap-2.5 items-start">
                            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span className="leading-relaxed text-slate-200">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Highlights / Why it stands out */}
                    {selectedProject.standout && (
                      <div className="bg-indigo-950/10 border border-indigo-500/10 p-4 rounded-xl">
                        <div className="flex items-center gap-1.5 text-indigo-400 font-bold mb-1.5 uppercase tracking-widest text-[9px] font-mono">
                          <Sparkles className="w-4 h-4" /> Recruiting Impact Highlight
                        </div>
                        <p className="italic text-slate-300 font-serif leading-relaxed">
                          "{selectedProject.standout}"
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'system' && (
                  <div className="flex flex-col gap-6">
                    {/* Architecture Details */}
                    <div>
                      <div className="flex items-center gap-1.5 text-slate-100 font-bold mb-2.5 uppercase tracking-widest text-[9px] font-mono">
                        <Server className="w-4 h-4 text-purple-400" /> Pipeline & Architecture
                      </div>
                      <p className="leading-relaxed bg-white/5 p-4 rounded-xl border border-white/5 text-slate-300">
                        {selectedProject.architecture}
                      </p>
                    </div>

                    {/* Engineering Decisions */}
                    <div>
                      <div className="flex items-center gap-1.5 text-slate-100 font-bold mb-2.5 uppercase tracking-widest text-[9px] font-mono">
                        <Terminal className="w-4 h-4 text-amber-400" /> Engineering Decisions & Tradeoffs
                      </div>
                      <p className="leading-relaxed bg-white/5 p-4 rounded-xl border border-white/5 text-slate-300">
                        {selectedProject.engineeringDecisions}
                      </p>
                    </div>

                    {/* Tech Pills */}
                    <div>
                      <div className="text-[9px] uppercase font-bold text-slate-500 tracking-widest font-mono mb-2">Technologies Used</div>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProject.tech.map((t) => (
                          <span key={t} className="bg-slate-900 border border-white/5 text-slate-200 px-3 py-1 rounded font-mono font-bold">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'readiness' && (
                  <div className="flex flex-col gap-6">
                    {/* Scalability & Security Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="bg-white/5 border border-white/5 p-4 rounded-xl">
                        <div className="flex items-center gap-1.5 text-blue-400 font-bold mb-2 uppercase tracking-widest text-[9px] font-mono">
                          <Layers className="w-4 h-4" /> Scalability
                        </div>
                        <p className="leading-relaxed text-slate-300">{selectedProject.scalability}</p>
                      </div>

                      <div className="bg-white/5 border border-white/5 p-4 rounded-xl">
                        <div className="flex items-center gap-1.5 text-cyan-400 font-bold mb-2 uppercase tracking-widest text-[9px] font-mono">
                          <Shield className="w-4 h-4" /> Security Architecture
                        </div>
                        <p className="leading-relaxed text-slate-300">{selectedProject.security}</p>
                      </div>
                    </div>

                    {/* AI Integration */}
                    {selectedProject.aiIntegration && (
                      <div>
                        <div className="flex items-center gap-1.5 text-slate-100 font-bold mb-2.5 uppercase tracking-widest text-[9px] font-mono">
                          <Sparkles className="w-4 h-4 text-indigo-400" /> AI Integration details
                        </div>
                        <p className="leading-relaxed bg-white/5 p-4 rounded-xl border border-white/5 text-slate-300">
                          {selectedProject.aiIntegration}
                        </p>
                      </div>
                    )}

                    {/* Future Scope */}
                    <div>
                      <div className="flex items-center gap-1.5 text-slate-100 font-bold mb-2.5 uppercase tracking-widest text-[9px] font-mono">
                        <TrendingUp className="w-4 h-4 text-emerald-400" /> Future Scope & Roadmaps
                      </div>
                      <p className="leading-relaxed bg-white/5 p-4 rounded-xl border border-white/5 text-slate-300">
                        {selectedProject.futureScope}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer with actions */}
              <div className="bg-[#03040c]/90 px-6 py-3 border-t border-white/5 flex gap-3">
                <a href={selectedProject.github} target="_blank" rel="noreferrer" className="flex-1 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-200 rounded-lg text-[9px] font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-1.5">
                  <ExternalLink className="w-3.5 h-3.5" /> GitHub
                </a>
                <a href={selectedProject.demoUrl} target="_blank" rel="noreferrer" className="flex-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-[9px] font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-1.5">
                  <ExternalLink className="w-3.5 h-3.5" /> Demo
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
