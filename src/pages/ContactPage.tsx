import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, MapPin, Send, CheckCircle2, HelpCircle, Plus, Minus } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { AnimatedText } from '../components/ui/AnimatedText';
import { Footer } from '../components/layout/Footer';

export const ContactPage: React.FC = () => {
  const { t } = useLanguage();

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    service: t.contact.form.serviceOptions[0] || 'Website Development',
    budget: '$15k – $30k',
    timeline: '1–2 Months',
    details: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 700);
  };

  const faqs = [
    {
      q: 'What is WEBLAB’s typical project lead time?',
      a: 'Standard website and digital flagship builds typically span 4 to 8 weeks depending on scope, custom WebGL requirements, and content readiness.',
    },
    {
      q: 'Do you work with existing tech stacks and headless CMS platforms?',
      a: 'Yes. We build seamlessly on Next.js, React, Node.js, Shopify, Strapi, Sanity, and custom REST/GraphQL APIs.',
    },
    {
      q: 'How do you handle maintenance and post-launch support?',
      a: 'We provide dedicated post-launch SLAs covering performance monitoring, security updates, feature expansions, and core web vitals optimization.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#0D1321] pt-28 sm:pt-36 text-white selection:bg-white selection:text-[#0D1321]">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 pb-28">
        {/* Banner */}
        <div className="mb-16 max-w-4xl">
          <span className="font-mono-tech text-xs tracking-widest text-[#8A95A5] uppercase block mb-3">
            01 // INITIATE PROJECT SPECIFICATION
          </span>
          <AnimatedText
            text="START A NEW COLLABORATION."
            className="font-display text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white block leading-none mb-6"
          />
          <p className="text-base sm:text-xl text-[#8A95A5] font-light leading-relaxed">
            Have a digital flagship, WebGL project, or custom software challenge? Tell us about your goals and specifications below.
          </p>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-24">
          {/* Left Column: Direct Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-8 bg-[#151C2C]/60 border border-white/10 rounded-2xl space-y-6 shadow-2xl">
              <span className="font-mono-tech text-xs tracking-widest text-[#8A95A5] uppercase block">
                DIRECT INQUIRY & LOCATION
              </span>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#0D1321] border border-white/10 rounded-xl text-white shrink-0">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-mono-tech text-xs text-[#8A95A5] mb-1">
                    OFFICIAL AGENCY EMAIL
                  </div>
                  <div className="font-display font-medium text-white text-sm sm:text-base">
                    contact@weblab.agency
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#0D1321] border border-white/10 rounded-xl text-white shrink-0">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-mono-tech text-xs text-[#8A95A5] mb-1">
                    STUDIO LOCATION
                  </div>
                  <div className="font-display font-medium text-white text-sm sm:text-base">
                    Available Worldwide // Remote Studio
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 font-mono-tech text-xs text-[#8A95A5]">
                RESPONSE SLA: <span className="text-white font-bold">&lt; 24 Hours</span>
              </div>
            </div>
          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 bg-[#151C2C]/70 border border-white/10 rounded-3xl shadow-2xl relative">
              {isSubmitted ? (
                <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center text-white mb-2">
                    <CheckCircle2 className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {t.contact.form.successTitle}
                  </h3>
                  <p className="text-sm text-[#8A95A5] max-w-md leading-relaxed">
                    {t.contact.form.successMessage}
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormState({
                        name: '',
                        email: '',
                        service: t.contact.form.serviceOptions[0] || 'Website Development',
                        budget: '$15k – $30k',
                        timeline: '1–2 Months',
                        details: '',
                      });
                    }}
                    className="mt-4 px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-mono-tech tracking-wider transition-colors cursor-pointer"
                  >
                    {t.contact.form.resetBtn}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="font-mono-tech text-xs text-[#8A95A5] uppercase tracking-wider block mb-2">
                        {t.contact.form.nameLabel}
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder={t.contact.form.namePlaceholder}
                        className="w-full px-4 py-3 bg-[#0D1321] border border-white/10 rounded-xl text-white placeholder-white/20 text-sm focus:outline-none focus:border-white/40 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="font-mono-tech text-xs text-[#8A95A5] uppercase tracking-wider block mb-2">
                        {t.contact.form.emailLabel}
                      </label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder={t.contact.form.emailPlaceholder}
                        className="w-full px-4 py-3 bg-[#0D1321] border border-white/10 rounded-xl text-white placeholder-white/20 text-sm focus:outline-none focus:border-white/40 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-mono-tech text-xs text-[#8A95A5] uppercase tracking-wider block mb-2">
                      {t.contact.form.serviceLabel}
                    </label>
                    <select
                      value={formState.service}
                      onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                      className="w-full px-4 py-3 bg-[#0D1321] border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-white/40 transition-colors"
                    >
                      {t.contact.form.serviceOptions.map((opt, i) => (
                        <option key={i} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="font-mono-tech text-xs text-[#8A95A5] uppercase tracking-wider block mb-2">
                        Estimated Budget
                      </label>
                      <select
                        value={formState.budget}
                        onChange={(e) => setFormState({ ...formState, budget: e.target.value })}
                        className="w-full px-4 py-3 bg-[#0D1321] border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-white/40 transition-colors"
                      >
                        <option value="$5k – $15k">$5k – $15k</option>
                        <option value="$15k – $30k">$15k – $30k</option>
                        <option value="$30k – $50k">$30k – $50k</option>
                        <option value="$50k+">$50k+</option>
                      </select>
                    </div>

                    <div>
                      <label className="font-mono-tech text-xs text-[#8A95A5] uppercase tracking-wider block mb-2">
                        Expected Timeline
                      </label>
                      <select
                        value={formState.timeline}
                        onChange={(e) => setFormState({ ...formState, timeline: e.target.value })}
                        className="w-full px-4 py-3 bg-[#0D1321] border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-white/40 transition-colors"
                      >
                        <option value="< 1 Month">&lt; 1 Month</option>
                        <option value="1–2 Months">1–2 Months</option>
                        <option value="3+ Months">3+ Months</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="font-mono-tech text-xs text-[#8A95A5] uppercase tracking-wider block mb-2">
                      {t.contact.form.detailsLabel}
                    </label>
                    <textarea
                      rows={4}
                      value={formState.details}
                      onChange={(e) => setFormState({ ...formState, details: e.target.value })}
                      placeholder={t.contact.form.detailsPlaceholder}
                      className="w-full px-4 py-3 bg-[#0D1321] border border-white/10 rounded-xl text-white placeholder-white/20 text-sm focus:outline-none focus:border-white/40 transition-colors resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-8 bg-white hover:bg-slate-100 text-[#0D1321] font-display font-bold text-sm tracking-wider uppercase rounded-xl transition-all duration-200 shadow-xl flex items-center justify-center gap-3 disabled:opacity-50 cursor-pointer"
                  >
                    <span>
                      {isSubmitting ? t.contact.form.submittingBtn : t.contact.form.submitBtn}
                    </span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="p-8 sm:p-12 bg-[#151C2C]/40 border border-white/10 rounded-3xl space-y-6">
          <div className="flex items-center gap-2 font-mono-tech text-xs text-[#8A95A5] uppercase tracking-wider">
            <HelpCircle className="w-4 h-4 text-white" />
            <span>FREQUENTLY ASKED QUESTIONS</span>
          </div>

          <div className="divide-y divide-white/10">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div key={idx} className="py-4">
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between text-left focus:outline-none cursor-pointer"
                  >
                    <span className="font-display font-bold text-base sm:text-lg text-white">
                      {faq.q}
                    </span>
                    <div className="p-1.5 rounded bg-[#0D1321] border border-white/10 text-white">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </div>
                  </button>

                  {isOpen && (
                    <p className="mt-3 text-xs sm:text-sm text-[#8A95A5] leading-relaxed">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};
