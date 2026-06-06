/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { FAQ } from '../types';
import { FAQS } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft, HelpCircle, Flame, Plus, Check } from 'lucide-react';

export default function InteractiveFaqWidget() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  // Infinitely loop active question every 6.5 seconds
  useEffect(() => {
    if (!autoplay) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % FAQS.length);
    }, 6500);
    return () => clearInterval(interval);
  }, [autoplay]);

  const handleNext = () => {
    setAutoplay(false); // pause on interaction
    setActiveIndex((prev) => (prev + 1) % FAQS.length);
  };

  const handlePrev = () => {
    setAutoplay(false); // pause on interaction
    setActiveIndex((prev) => (prev - 1 + FAQS.length) % FAQS.length);
  };

  const selectFaq = (idx: number) => {
    setAutoplay(false);
    setActiveIndex(idx);
  };

  const activeFAQ = FAQS[activeIndex];

  // Pick up wait items (the non-active ones)
  const waitItems = FAQS.map((faq, index) => ({ faq, index })).filter(
    (item) => item.index !== activeIndex
  );

  return (
    <div id="interactive-faq-space" className="w-full flex flex-col md:flex-row gap-10 items-stretch font-sans select-none">
      
      {/* 1. Main Focus Stage Side (The one that slides from bottom) */}
      <div className="w-full md:w-3/5 flex flex-col justify-center min-h-[360px] sm:min-h-[400px] relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFAQ.id}
            initial={{ opacity: 0, y: 80, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -40, scale: 0.95 }}
            transition={{ type: "spring", damping: 18, stiffness: 120 }}
            className="w-full rounded-3xl border-2 border-brand-accent bg-brand-bg-sec p-6 sm:p-10 shadow-[0_20px_50px_rgba(58,191,248,0.18)] flex flex-col justify-between relative overflow-hidden h-full"
          >
            {/* Absolute indicator labels */}
            <div className="absolute top-0 right-0 h-24 w-24 rounded-full bg-brand-accent/5 filter blur-xl pointer-events-none" />
            <div className="absolute top-4 right-4 flex items-center gap-1.5 font-mono text-[9px] font-black text-brand-accent uppercase bg-brand-card/45 px-3 py-1 rounded-full border border-brand-border-bright/20">
              <Flame size={12} className="animate-pulse text-amber-400" />
              <span>SAVOL-JAVOB {activeIndex + 1}/{FAQS.length}</span>
            </div>

            <div className="space-y-6">
              {/* Question Headline */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 border-b border-brand-border-bright/10 pb-3">
                  <span className="h-8 w-8 rounded-full bg-brand-accent/15 border border-brand-accent/30 text-brand-accent text-xs font-black flex items-center justify-center font-mono select-none shrink-0">
                    Q
                  </span>
                  <p className="font-display text-sm sm:text-lg font-black text-white m-0 leading-snug">
                    {activeFAQ.question}
                  </p>
                </div>
              </div>

              {/* Answer block floating up info */}
              <div className="rounded-2xl bg-brand-card/25 p-4 sm:p-5 border border-brand-border-light/10 text-xs sm:text-sm leading-relaxed text-slate-200">
                <span className="block font-mono text-[9px] font-extrabold text-brand-accent uppercase tracking-widest mb-1.5">
                  JAVOBIMIZ • ANSWER:
                </span>
                <p className="m-0 font-medium text-slate-100 whitespace-pre-line leading-relaxed">
                  {activeFAQ.answer}
                </p>
              </div>
            </div>

            {/* Pagination Manual Trigger Navigation Block */}
            <div className="flex items-center justify-between gap-4 mt-6 border-t border-brand-border-bright/10 pt-4">
              <span className="text-[10px] font-mono text-brand-muted/70 flex items-center gap-1 animate-pulse">
                <span>⏱️ Avtomatik aylanish faol:</span>
                <span className={autoplay ? "text-emerald-400 font-bold" : "text-amber-400 font-bold"}>
                  {autoplay ? "looping..." : "paused"}
                </span>
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  className="h-9 w-9 rounded-xl bg-brand-card flex items-center justify-center border border-brand-border text-brand-accent hover:border-[#f7e02b] hover:text-white transition-all cursor-pointer shadow"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={handleNext}
                  className="h-9 w-9 rounded-xl bg-[#f7e02b] flex items-center justify-center text-black font-bold hover:bg-amber-400 transition-all cursor-pointer shadow"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

          </motion.div>
        </AnimatePresence>
      </div>

      {/* 2. Side Stack List (Unactive elements waiting - styled smaller and clean to tap select) */}
      <div className="w-full md:w-2/5 flex flex-col justify-center space-y-3 p-1 rounded-2xl">
        <span className="font-mono text-[9px] font-black uppercase text-brand-muted tracking-widest pl-2">
          HAMMA SAVOLLAR (BATAFSIL KO'RISH UCHUN BOSING)
        </span>

        <div className="space-y-2.5 max-h-[360px] md:max-h-[420px] overflow-y-auto pr-2 custom-scroll">
          {FAQS.map((faq, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={faq.id}
                onClick={() => selectFaq(idx)}
                className={`w-full rounded-2xl border transition-all duration-300 p-4 relative cursor-pointer text-left ${
                  isActive
                    ? 'border-[#f7e02b]/40 bg-[#f7e02b]/5 scale-[0.98]'
                    : 'border-brand-border bg-brand-card/40 hover:border-brand-accent/50 hover:bg-brand-card/85'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <span className={`h-5 w-5 rounded-md flex items-center justify-center font-mono text-[9px] font-black shrink-0 ${
                    isActive 
                      ? 'bg-[#f7e02b] text-black' 
                      : 'bg-brand-card text-brand-muted border border-brand-border-bright/20'
                  }`}>
                    {idx + 1}
                  </span>
                  
                  <div className="min-w-0 flex-1">
                    <p className={`font-sans text-[11px] sm:text-xs font-bold leading-normal truncate m-0 ${
                      isActive ? 'text-[#f7e02b]' : 'text-slate-300 group-hover:text-white'
                    }`}>
                      {faq.question}
                    </p>
                    {isActive && (
                      <span className="inline-flex items-center gap-0.5 font-mono text-[8px] font-black text-[#22c55e] mt-1 uppercase">
                        <Check size={10} /> Dasturda faol ko'rinishda
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
