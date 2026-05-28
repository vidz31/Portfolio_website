import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import { Mail, Send, Check } from 'lucide-react';
import confetti from 'canvas-confetti';
import { SpotlightCard } from '../components/ui/SpotlightCard';

const contactFormSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' })
});

export const Contact = () => {
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(contactFormSchema)
  });

  const onSubmit = async (data) => {
    setIsSending(true);
    
    try {
      const response = await fetch("https://formsubmit.co/ajax/vidhitrivedi3110@gmail.com", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          message: data.message,
          _subject: `New Portfolio Message from ${data.name}`
        })
      });

      if (response.ok) {
        setIsSent(true);
        reset();

        // Trigger visual confetti burst
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 }
        });

        setTimeout(() => {
          setIsSent(false);
        }, 5000);
      } else {
        alert("Oops! There was an issue sending your message. Please try again or email directly.");
      }
    } catch (error) {
      console.error("Contact Form Submit Error:", error);
      alert("Network error: Could not reach the email server. Please email directly.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="py-28 px-4 relative max-w-5xl mx-auto border-t border-white/5">
      {/* Section Title */}
      <div className="flex flex-col items-center mb-16">
        <h2 className="cinematic-header text-4xl sm:text-6xl text-white text-center">
          Get In <span className="text-stroke-title uppercase">Touch</span>
        </h2>
        <div className="w-8 h-[2px] bg-gradient-to-r from-indigo-500 to-purple-500 mt-4" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start max-w-4xl mx-auto">
        {/* Info panel */}
        <div className="md:col-span-5 flex flex-col gap-6">
          <SpotlightCard className="p-6">
            <h3 className="text-xs font-bold text-white mb-4 uppercase font-syne tracking-widest">
              Direct Channels
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed mb-6">
              I am open to talking about internships, full-stack software development roles, ML engineering opportunities, hackathons, or startup project ideas. Drop me a line directly or use the secure message portal!
            </p>

            {/* Direct Links */}
            <div className="flex flex-col gap-4 text-xs font-semibold">
              <a 
                href="mailto:vidhitrivedi3110@gmail.com" 
                className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors group"
                data-hover-text="Mail"
              >
                <div className="p-2.5 bg-white/5 border border-white/5 rounded-xl group-hover:scale-105 transition-transform shrink-0">
                  <Mail className="w-4 h-4 text-indigo-400" />
                </div>
                <div>
                  <div className="text-[8px] text-slate-500 uppercase tracking-widest font-mono">Email Direct</div>
                  <div className="font-mono text-[10px]">vidhitrivedi3110@gmail.com</div>
                </div>
              </a>

              <a 
                href="https://www.linkedin.com/in/vidhi-trivedi-a35b31309/" 
                target="_blank" 
                rel="noreferrer" 
                className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors group"
                data-hover-text="Linkedin"
              >
                <div className="p-2.5 bg-white/5 border border-white/5 rounded-xl group-hover:scale-105 transition-transform shrink-0">
                  <svg className="w-4 h-4 text-purple-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
                </div>
                <div>
                  <div className="text-[8px] text-slate-500 uppercase tracking-widest font-mono">LinkedIn Profile</div>
                  <div className="font-mono text-[10px]">vidhi-trivedi-a35b31309</div>
                </div>
              </a>

              <a 
                href="https://github.com/vidz31" 
                target="_blank" 
                rel="noreferrer" 
                className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors group"
                data-hover-text="Github"
              >
                <div className="p-2.5 bg-white/5 border border-white/5 rounded-xl group-hover:scale-105 transition-transform shrink-0">
                  <svg className="w-4 h-4 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
                </div>
                <div>
                  <div className="text-[8px] text-slate-500 uppercase tracking-widest font-mono">GitHub Repository</div>
                  <div className="font-mono text-[10px]">github.com/vidz31</div>
                </div>
              </a>
            </div>
          </SpotlightCard>
        </div>

        {/* Contact Form */}
        <div className="md:col-span-7">
          <SpotlightCard className="p-6">
            {isSent ? (
              <div className="flex flex-col items-center justify-center py-8 text-center gap-4">
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                  <Check className="w-8 h-8 text-emerald-400" />
                </div>
                <h4 className="text-base font-bold text-white font-syne">Message Sent!</h4>
                <p className="text-xs text-slate-400">
                  Thank you for reaching out. I'll get back to you as soon as possible.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
                {/* Name */}
                <div>
                  <label className="block text-[8px] uppercase font-bold text-slate-400 mb-1.5 tracking-widest font-mono">
                    Your Name
                  </label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    {...register('name')}
                    className="w-full bg-[#050614] border border-white/5 rounded-xl px-3 py-2.5 text-xs text-slate-100 placeholder-slate-700 outline-none focus:border-indigo-500/50 transition-colors"
                  />
                  {errors.name && (
                    <span className="text-[9px] text-rose-400 font-bold mt-1 inline-block">
                      {errors.name.message}
                    </span>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-[8px] uppercase font-bold text-slate-400 mb-1.5 tracking-widest font-mono">
                    Your Email
                  </label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    {...register('email')}
                    className="w-full bg-[#050614] border border-white/5 rounded-xl px-3 py-2.5 text-xs text-slate-100 placeholder-slate-700 outline-none focus:border-indigo-500/50 transition-colors"
                  />
                  {errors.email && (
                    <span className="text-[9px] text-rose-400 font-bold mt-1 inline-block">
                      {errors.email.message}
                    </span>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-[8px] uppercase font-bold text-slate-400 mb-1.5 tracking-widest font-mono">
                    Your Message
                  </label>
                  <textarea
                    placeholder="Tell me about your opportunity or interest..."
                    rows={4}
                    {...register('message')}
                    className="w-full bg-[#050614] border border-white/5 rounded-xl px-3 py-2.5 text-xs text-slate-100 placeholder-slate-700 outline-none focus:border-indigo-500/50 transition-colors resize-none"
                  />
                  {errors.message && (
                    <span className="text-[9px] text-rose-400 font-bold mt-1 inline-block">
                      {errors.message.message}
                    </span>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full px-4 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 disabled:from-slate-700 disabled:to-slate-700 text-white text-[10px] font-bold uppercase tracking-widest rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/35 border border-indigo-500/25 cursor-pointer mt-2"
                >
                  {isSending ? (
                    <>
                      <span className="animate-spin h-3.5 w-3.5 border-2 border-current border-t-transparent rounded-full" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>

                <p className="text-[8px] text-slate-500 text-center mt-2">
                  Your information is safe. I'll only use it to respond to your inquiry.
                </p>
              </form>
            )}
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};

export default Contact;
