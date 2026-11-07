import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Send, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { AnimatedText } from '../ui/AnimatedText';

export const ContactSection: React.FC = () => {
  const { t } = useLanguage();

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    service: t.contact.form.serviceOptions[0],
    details: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 700);
  };

  return (
    <section
      id="contact"
      className="relative w-full pt-28 sm:pt-36 pb-16 bg-[#0D1321] border-t border-white/10"
    >
      {/* Subtle Ambient Radial Glow in Background (Untrapped, pointer-events-none) */}
      <div
        className="pointer-events-none absolute -top-24 right-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-white/[0.03] to-transparent blur-3xl"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 mb-24 relative z-10">
        {/* Section Tag with Blur Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-mono-tech text-xs tracking-widest text-[#8A95A5] uppercase mb-6"
        >
          {t.contact.tag}
        </motion.div>

        {/* Large Monumental Typography Headline with GSAP Blur-to-Focus */}
        <div className="max-w-5xl mb-16">
          <AnimatedText
            text={t.contact.heading}
            className="font-display text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight text-white mb-6 block leading-[1.02]"
          />
          <motion.p
            initial={{ opacity: 0, y: 25, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-xl text-[#8A95A5] font-light max-w-2xl leading-relaxed"
          >
            {t.contact.subheading}
          </motion.p>
        </div>

        {/* 2-Column Grid with Smooth Blur-to-Sharp Scroll Reveals */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct channels with Staggered Entrance */}
          <motion.div
            initial={{ opacity: 0, y: 35, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="p-8 bg-[#151C2C]/60 border border-white/10 rounded-2xl space-y-6 shadow-2xl backdrop-blur-sm">
              <span className="font-mono-tech text-xs tracking-widest text-[#8A95A5] uppercase block">
                {t.contact.directTitle}
              </span>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#0D1321] border border-white/10 rounded-lg text-white shrink-0">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-mono-tech text-xs text-[#8A95A5] mb-1">
                    {t.contact.emailLabel}
                  </div>
                  <div className="font-display font-medium text-white text-sm sm:text-base">
                    {t.contact.emailValue}
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#0D1321] border border-white/10 rounded-lg text-white shrink-0">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-mono-tech text-xs text-[#8A95A5] mb-1">
                    {t.contact.locationLabel}
                  </div>
                  <div className="font-display font-medium text-white text-sm sm:text-base">
                    {t.contact.locationValue}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Project Initiation Form with Blur Entrance */}
          <motion.div
            initial={{ opacity: 0, y: 35, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="p-8 sm:p-10 bg-[#151C2C]/70 border border-white/10 rounded-2xl relative shadow-2xl backdrop-blur-sm">
              {isSubmitted ? (
                <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center text-white mb-2">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    {t.contact.form.successTitle}
                  </h3>
                  <p className="text-sm text-[#8A95A5] max-w-md">
                    {t.contact.form.successMessage}
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormState({
                        name: '',
                        email: '',
                        service: t.contact.form.serviceOptions[0],
                        details: '',
                      });
                    }}
                    className="mt-4 px-6 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-mono-tech tracking-wider transition-colors"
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
                        className="w-full px-4 py-3 bg-[#0D1321] border border-white/10 rounded-lg text-white placeholder-white/20 text-sm focus:outline-none focus:border-white/40 transition-colors"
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
                        className="w-full px-4 py-3 bg-[#0D1321] border border-white/10 rounded-lg text-white placeholder-white/20 text-sm focus:outline-none focus:border-white/40 transition-colors"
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
                      className="w-full px-4 py-3 bg-[#0D1321] border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-white/40 transition-colors"
                    >
                      {t.contact.form.serviceOptions.map((opt, i) => (
                        <option key={i} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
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
                      className="w-full px-4 py-3 bg-[#0D1321] border border-white/10 rounded-lg text-white placeholder-white/20 text-sm focus:outline-none focus:border-white/40 transition-colors resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-8 bg-white hover:bg-slate-100 text-[#0D1321] font-display font-bold text-sm tracking-wider uppercase rounded-lg transition-all duration-200 shadow-xl flex items-center justify-center gap-3 disabled:opacity-50 cursor-pointer"
                  >
                    <span>
                      {isSubmitting ? t.contact.form.submittingBtn : t.contact.form.submitBtn}
                    </span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Animated Bottom Marquee with Fade-in */}
      <motion.div
        initial={{ opacity: 0, filter: 'blur(8px)' }}
        whileInView={{ opacity: 1, filter: 'blur(0px)' }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full py-6 border-t border-b border-white/10 bg-[#151C2C]/30 overflow-hidden whitespace-nowrap select-none"
      >
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 25, ease: 'linear', repeat: Infinity }}
          className="inline-flex gap-8 font-mono-tech text-sm tracking-widest text-[#8A95A5]"
        >
          {t.contact.marquee.map((item, idx) => (
            <span key={idx}>{item}</span>
          ))}
          {t.contact.marquee.map((item, idx) => (
            <span key={`dup-${idx}`}>{item}</span>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};
