import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, X, User, Terminal } from 'lucide-react';
import { usePortfolioStore } from '../state/usePortfolioStore';

const KNOWLEDGE_BASE = [
  {
    keywords: ['cgpa', 'education', 'study', 'college', 'baroda', 'msu', 'university', 'gpa', 'academics', 'degree', 'qualification', 'marks'],
    response: "🎓 **EDUCATION & ACADEMICS**\n\nVidhi K. Trivedi is pursuing a Bachelor of Engineering (B.E.) in Computer Science at the prestigious **MSU Baroda**.\n\n📈 **Academic Standings:**\n• **CGPA:** 9.14 / 10\n• **Focus:** Dedicated commitment to academic and software engineering excellence."
  },
  {
    keywords: ['interested roles', 'interested role', 'interested', 'roles', 'role', 'position', 'positions', 'career', 'job profile', 'profile', 'aspire', 'aspiring', 'goals', 'goal', 'future', 'looking for', 'opportunity', 'opportunities'],
    response: "🎯 **INTERESTED ROLES & CAREER GOALS**\n\nVidhi is actively seeking Full-Time roles and Internships in:\n\n• 💻 **Full Stack Software Engineering**\n• 🧠 **AI/ML Engineering**\n• 💳 **FinTech & WealthTech Development**\n• 🎨 **Front-End Engineering (React, TS, Tailwind)**\n\nShe is passionate about building scalable digital platforms, civic intelligence systems, and data analytics tools."
  },
  {
    keywords: ['linkedin', 'linkedin profile', 'connect', 'socials', 'social media', 'linkedin link'],
    response: "🔗 **CONNECT ON LINKEDIN**\n\nLet's connect! You can find my profile here:\n👉 [linkedin.com/in/vidhi-trivedi-a35b31309/](https://www.linkedin.com/in/vidhi-trivedi-a35b31309/)\n\nI am always open to discussing internships, full-time engineering roles, and collaborative projects."
  },
  {
    keywords: ['github', 'repos', 'repository', 'code', 'git', 'github profile', 'github link', 'source code'],
    response: "🚀 **EXPLORE SOURCE CODE ON GITHUB**\n\nCheck out my open-source projects, architecture designs, and contributions:\n👉 [github.com/vidz31](https://github.com/vidz31)\n\nMost of the core projects showcased on this portfolio are fully documented and hosted there!"
  },
  {
    keywords: ['email', 'contact', 'mail', 'reach', 'message', 'phone', 'write to', 'connect with her', 'get in touch'],
    response: "📬 **GET IN TOUCH**\n\nI'd love to hear from you! You can reach me via:\n\n• 📧 **Email:** [vidhitrivedi3110@gmail.com](mailto:vidhitrivedi3110@gmail.com)\n• 💬 **Portfolio Message Portal:** You can also drop a message directly in the **Contact** section at the bottom of this page!\n\nI'll get back to you as soon as possible."
  },
  {
    keywords: ['resume', 'cv', 'download', 'resume download', 'pdf'],
    response: "📄 **RESUME / CV**\n\nYou can access my resume through:\n\n• 📥 **Direct Download:** [Download Resume (PDF)](/Vidhi_Trivedi_Resume_Final.pdf)\n• 📂 **Resume Section:** Scroll down to the Resume section on this page to view and download it."
  },
  {
    keywords: ['projects', 'portfolio', 'project', 'apps', 'products'],
    response: "🚀 **FEATURED PORTFOLIO PROJECTS**\n\nHere are the top-tier projects I've built:\n\n1️⃣ **SmartCitizenHub** — AI Civic platform with waste monitoring & density tracking.\n2️⃣ **SkillNavigator** — AI career guide with SignalR real-time chats.\n3️⃣ **Assetify** — FinTech dashboard with SVG investment charts.\n4️⃣ **GSTraIQ** — Tax compliance tracker and calculations engine.\n5️⃣ **HabitSphere** — ML-driven daily compliance and routine predictor.\n6️⃣ **AutoRent** — MERN vehicle reservation marketplace.\n7️⃣ **Legal Guide** — AI semantic query law chatbot (FastAPI & RAG).\n8️⃣ **TalentTrade** — Async peer skill exchange matchmaker.\n9️⃣ **SkillsBarter** — Live socket-powered study collaboration room."
  },
  {
    keywords: ['smartcitizenhub', 'smartcitizen', 'hub', 'waste', 'civic'],
    response: "🏙️ **SMARTCITIZENHUB**\n\nAn AI-driven Civic Intelligence Platform built with React, Node.js, Express, and MongoDB.\n\n• **Core Features:** Geotagged issue reporting, AI-based waste monitoring (YOLOv8 model), crowd density estimation, and an admin dashboard."
  },
  {
    keywords: ['skillnavigator', 'career', 'navigator', 'mentor'],
    response: "🧭 **SKILLNAVIGATOR**\n\nAn AI-powered Career Guidance Platform using ASP.NET Core 8, React, SQL Server, and SignalR.\n\n• **Core Features:** Personalized career paths, student-mentor chat, dynamic roadmap generator, and real-time dashboard updates."
  },
  {
    keywords: ['assetify', 'asset', 'wealth', 'tracking'],
    response: "📈 **ASSETIFY**\n\nA comprehensive Digital Asset Management & Investment Education platform.\n\n• **Core Features:** built using JavaScript, React, Finance APIs, and Recharts for portfolio tracking and ROI analytics."
  },
  {
    keywords: ['gstraiq', 'gst', 'tax', 'compliance'],
    response: "🧾 **GSTRAIQ**\n\nA smart GST analytics and tax compliance platform built with JavaScript, React, Node.js, Express, and Chart.js.\n\n• **Core Features:** Simplifies GST calculations and reporting workflows for small and medium enterprises (SMEs)."
  },
  {
    keywords: ['habitsphere', 'habit', 'tracker'],
    response: "🔄 **HABITSPHERE**\n\nAn AI Habit Tracker utilizing Python, Random Forest, and Pandas.\n\n• **Core Features:** Provides personalized habit building recommendations, prediction models, and interactive analytics to help users optimize their routines."
  },
  {
    keywords: ['autorent', 'rental', 'car', 'vehicle'],
    response: "🚗 **AUTORENT**\n\nA modern Full-Stack Marketplace enabling users to book and rent vehicles.\n\n• **Core Features:** Built on the MERN stack (MongoDB, Express, React, Node) with scheduling safety logic and fleet management dashboards."
  },
  {
    keywords: ['legal', 'law', 'chatbot', 'guide'],
    response: "⚖️ **LEGAL GUIDE**\n\nAn AI-assisted Legal Guidance Platform running custom vector index semantic searches (LlamaIndex, OpenAI API, FastAPI, React).\n\n• **Core Features:** Breaks down dense legal jargon for citizens and helps guide document workflows."
  },
  {
    keywords: ['talenttrade', 'skillsbarter', 'barter', 'exchange', 'trade', 'matching'],
    response: "🤝 **SKILL EXCHANGE PLATFORMS**\n\nVidhi has built two distinct platforms:\n• **TalentTrade**: A peer-to-peer matching network (React, Node, Express, MongoDB) matching industry professionals for async mentorship.\n• **SkillsBarter**: An interactive live study session coordination tool using Socket.io and React for real-time boards."
  },
  {
    keywords: ['skills', 'stack', 'technologies', 'react', 'node', 'python', 'ml', 'database', 'backend', 'frontend'],
    response: "🛠️ **TECHNICAL SKILL SET**\n\n• 🎨 **FRONTEND:** React.js, TypeScript, Tailwind CSS, JavaScript, HTML, CSS.\n• ⚙️ **BACKEND:** Node.js, Express.js, ASP.NET Core (C#), REST APIs, JWT.\n• 💾 **DATABASES:** MongoDB, MySQL, SQL Server.\n• 🧠 **AI / ML:** Python, Scikit-learn, Pandas, NumPy, NLP, Random Forest, Logistic Regression, Data Visualization.\n• 🛠️ **TOOLS:** Git, GitHub, Postman, VS Code, Power BI."
  },
  {
    keywords: ['experience', 'intern', 'work', 'job', 'voldebug', 'coordinator'],
    response: "💼 **PROFESSIONAL EXPERIENCE**\n\n• 💻 **Web Developer Intern** at *Voldebug Innovations Pvt. Ltd.*\n  Designed and optimized responsive frontend layouts and integrated RESTful endpoints.\n\n• 👥 **Junior Training Coordinator** at *MSU Baroda*\n  Led coordinator operations, corporate communications, and campus training workflows."
  }
];

const formatMessageText = (text) => {
  if (!text) return '';
  
  const boldRegex = /\*\*(.*?)\*\*/g;
  const linkRegex = /\[(.*?)\]\((.*?)\)/g;
  
  let formatted = text
    .replace(boldRegex, '<strong>$1</strong>')
    .replace(linkRegex, '<a href="$2" target="_blank" rel="noreferrer" class="text-indigo-400 hover:underline font-bold">$1</a>');
    
  return <div dangerouslySetInnerHTML={{ __html: formatted }} className="whitespace-pre-line" />;
};

export const AIChatbot = () => {
  const { isChatbotOpen, setChatbotOpen } = usePortfolioStore();
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Initialize with a welcome message
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: 'welcome',
          sender: 'assistant',
          text: "Hi! I am Vidhi's AI Assistant. Ask me anything about her projects, education (CGPA 9.14), skills, or internship experience! Or click a shortcut below.",
          timestamp: new Date()
        }
      ]);
    }
  }, [messages.length]);

  useEffect(() => {
    // Scroll to bottom after layout paints
    const timer = setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
    return () => clearTimeout(timer);
  }, [messages, isTyping]);

  const handleSendMessage = (text) => {
    if (!text.trim()) return;

    // Add user message
    const userMessage = {
      id: Math.random().toString(),
      sender: 'user',
      text,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const responseText = getAIResponse(text);
      const assistantMessage = {
        id: Math.random().toString(),
        sender: 'assistant',
        text: responseText,
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 700);
  };

  const getAIResponse = (query) => {
    const cleanQuery = query.toLowerCase();
    
    let bestMatch = null;
    let maxScore = 0;
    
    for (const item of KNOWLEDGE_BASE) {
      let score = 0;
      for (const keyword of item.keywords) {
        if (cleanQuery.includes(keyword)) {
          score += 1;
          // Word boundary boost
          if (new RegExp(`\\b${keyword}\\b`).test(cleanQuery)) {
            score += 2;
          }
        }
      }
      
      if (score > maxScore) {
        maxScore = score;
        bestMatch = item;
      }
    }
    
    if (maxScore > 0 && bestMatch) {
      return bestMatch.response;
    }
    
    // Default reply
    return "I am Vidhi's AI Portfolio Assistant! You can ask me about her CGPA, skills, internships, interested roles, project details, or links to LinkedIn and GitHub. Try typing 'skills' or checking out one of the links!";
  };

  const quickPrompts = [
    { label: '🎓 CGPA & College', query: 'Tell me about your education and CGPA' },
    { label: '💻 Tech Stack', query: 'What skills do you have?' },
    { label: '🚀 Core Projects', query: 'Show me your projects' },
    { label: '💼 Internships', query: 'Tell me about Voldebug and coordination' }
  ];

  return (
    <AnimatePresence>
      {isChatbotOpen && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.95 }}
          transition={{ type: 'spring', damping: 25, stiffness: 250 }}
          className="fixed bottom-6 right-6 w-[90%] sm:w-[380px] h-[500px] z-[90] glass-card border border-indigo-500/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-900/60 to-purple-900/60 px-4 py-3 flex items-center justify-between border-b border-white/5">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="text-xs font-bold tracking-widest uppercase text-slate-100">Vidhi's Core AI</span>
            </div>
            <button
              onClick={() => setChatbotOpen(false)}
              className="p-1 rounded hover:bg-white/5 text-slate-400 hover:text-white"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          </div>

          {/* Messages container */}
          <div className="flex-1 overflow-y-auto p-4 pb-8 flex flex-col gap-3 scrollbar-thin">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2 max-w-[85%] ${
                  msg.sender === 'user' ? 'self-end flex-row-reverse' : 'self-start'
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] shrink-0 ${
                    msg.sender === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-purple-950 text-purple-300 border border-purple-500/30'
                  }`}
                >
                  {msg.sender === 'user' ? <User className="w-3.5 h-3.5" /> : <Terminal className="w-3.5 h-3.5" />}
                </div>
                <div
                  className={`rounded-xl px-3 py-2 text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-blue-600 text-white font-medium rounded-tr-none'
                      : 'bg-[#0f112a]/80 text-slate-300 border border-white/5 rounded-tl-none'
                  }`}
                >
                  {msg.sender === 'user' ? msg.text : formatMessageText(msg.text)}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2 max-w-[80%] self-start">
                <div className="w-6 h-6 rounded-full bg-purple-950 text-purple-300 border border-purple-500/30 flex items-center justify-center text-[10px]">
                  <Terminal className="w-3.5 h-3.5" />
                </div>
                <div className="bg-[#0f112a]/80 border border-white/5 rounded-xl rounded-tl-none px-3 py-2 text-xs flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            <div className="h-2 shrink-0" />
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          <div className="px-4 py-2 flex flex-wrap gap-1.5 bg-[#050614]/40 border-t border-white/5">
            {quickPrompts.map((prompt) => (
              <button
                key={prompt.label}
                onClick={() => handleSendMessage(prompt.query)}
                className="text-[10px] bg-slate-900 hover:bg-slate-800 border border-white/5 text-slate-300 px-2 py-1 rounded-full transition-colors font-medium"
              >
                {prompt.label}
              </button>
            ))}
          </div>

          {/* Message Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputValue);
            }}
            className="p-3 border-t border-white/5 flex gap-2 items-center bg-[#070a1a]/60"
          >
            <input
              type="text"
              placeholder="Ask me something..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="flex-1 bg-slate-900 border border-white/5 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder-slate-500 outline-none focus:border-blue-500 transition-colors"
            />
            <button
              type="submit"
              className="p-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-colors shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AIChatbot;
