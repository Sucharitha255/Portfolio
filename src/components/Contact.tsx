import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Mail, Phone, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    
    // Simulate server request delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);

    // Burst confetti!
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#06b6d4', '#8b5cf6', '#ec4899', '#10b981'],
    });

    // Reset form after a delay
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when user edits
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  return (
    <section id="contact" className="py-20 px-6 relative">
      <div className="max-w-5xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold tracking-widest text-cyan-400 uppercase font-mono">PORT SERVICE</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold mt-2 bg-gradient-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
            GET IN TOUCH
          </h2>
          <div className="w-12 h-1 bg-cyan-500 mx-auto mt-4 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-stretch">
          {/* Info Details Panel */}
          <div className="lg:col-span-2 space-y-6 flex flex-col justify-between">
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-white font-display">Contact Directory</h3>
              <p className="text-xs md:text-sm text-zinc-400 leading-relaxed">
                Have a job opening, project opportunity, or want to say hello? Drop a line in the terminal form, or reach out directly via details below.
              </p>

              <div className="space-y-4 font-mono text-xs">
                {/* Email Info */}
                <div className="flex items-center gap-4 p-4 rounded-xl border border-zinc-850 bg-zinc-900/10">
                  <div className="p-2.5 rounded-lg border border-zinc-800 bg-zinc-950 text-cyan-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-zinc-500 block text-[9px]">EMAIL PATH</span>
                    <a href="mailto:sucharithad768@gmail.com" className="text-white hover:text-cyan-300 transition-colors">
                      sucharithad768@gmail.com
                    </a>
                  </div>
                </div>

                {/* Phone Info */}
                <div className="flex items-center gap-4 p-4 rounded-xl border border-zinc-850 bg-zinc-900/10">
                  <div className="p-2.5 rounded-lg border border-zinc-800 bg-zinc-950 text-purple-400">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-zinc-500 block text-[9px]">MOBILE CHANNEL</span>
                    <a href="tel:+919133322258" className="text-white hover:text-purple-300 transition-colors">
                      +91 9133322258
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Socials Connection */}
            <div className="pt-6 border-t border-zinc-850 flex items-center gap-3">
              <a
                href="https://github.com/Suchie-12"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center w-10 h-10 rounded-xl border border-zinc-850 bg-zinc-900/20 hover:border-zinc-700 hover:text-white text-zinc-400 transition-colors"
                title="GitHub Link"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/sucharitha-datthi"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center w-10 h-10 rounded-xl border border-zinc-850 bg-zinc-900/20 hover:border-zinc-700 hover:text-white text-zinc-400 transition-colors"
                title="LinkedIn Link"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>

          {/* Form Panel */}
          <div className="lg:col-span-3 p-6 md:p-8 rounded-2xl border border-zinc-850 bg-zinc-900/10 backdrop-blur-sm relative overflow-hidden">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4 text-xs font-mono"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1 text-left">
                      <label className="text-[10px] text-zinc-500">NAME ID</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full bg-zinc-950 border ${
                          errors.name ? 'border-rose-500' : 'border-zinc-800 focus:border-cyan-500/50'
                        } rounded-xl py-3 px-4 text-white placeholder-zinc-700 focus:outline-none transition-colors`}
                        placeholder="John Doe"
                      />
                      {errors.name && <span className="text-[9px] text-rose-500">{errors.name}</span>}
                    </div>

                    {/* Email */}
                    <div className="space-y-1 text-left">
                      <label className="text-[10px] text-zinc-500">EMAIL ADDRESS</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full bg-zinc-950 border ${
                          errors.email ? 'border-rose-500' : 'border-zinc-800 focus:border-cyan-500/50'
                        } rounded-xl py-3 px-4 text-white placeholder-zinc-700 focus:outline-none transition-colors`}
                        placeholder="john@example.com"
                      />
                      {errors.email && <span className="text-[9px] text-rose-500">{errors.email}</span>}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1 text-left">
                    <label className="text-[10px] text-zinc-500">SUBJECT PATH</label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className={`w-full bg-zinc-950 border ${
                        errors.subject ? 'border-rose-500' : 'border-zinc-800 focus:border-cyan-500/50'
                      } rounded-xl py-3 px-4 text-white placeholder-zinc-700 focus:outline-none transition-colors`}
                      placeholder="Collaboration inquiry"
                    />
                    {errors.subject && <span className="text-[9px] text-rose-500">{errors.subject}</span>}
                  </div>

                  {/* Message */}
                  <div className="space-y-1 text-left">
                    <label className="text-[10px] text-zinc-500">MESSAGE STREAM</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className={`w-full bg-zinc-950 border ${
                        errors.message ? 'border-rose-500' : 'border-zinc-800 focus:border-cyan-500/50'
                      } rounded-xl py-3 px-4 text-white placeholder-zinc-700 focus:outline-none resize-none transition-colors`}
                      placeholder="Write your message details here..."
                    />
                    {errors.message && <span className="text-[9px] text-rose-500">{errors.message}</span>}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 font-sans text-xs font-bold text-white shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed group"
                  >
                    {isSubmitting ? (
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>TRANSMIT PACKET</span>
                        <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <CheckCircle2 className="w-16 h-16 text-emerald-400 mb-4 animate-bounce" />
                  <h4 className="text-base font-bold text-white font-mono mb-2">TRANSMISSION COMPLETION</h4>
                  <p className="text-xs text-zinc-400 max-w-sm font-mono leading-relaxed mb-6">
                    Packet safely broadcasted! Your message was queued. Sucharitha will check it soon.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="px-6 py-2.5 rounded-xl border border-zinc-800 bg-zinc-950 text-xs font-mono font-bold text-zinc-400 hover:text-white hover:border-zinc-700 transition-colors cursor-pointer"
                  >
                    SEND ANOTHER PACKET
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
