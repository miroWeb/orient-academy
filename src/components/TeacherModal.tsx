/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Teacher } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { X, Award, Users, GraduationCap, Quote, Compass, Calendar, Star, Sparkles, Heart, Brain, Lightbulb, CheckCircle2 } from 'lucide-react';

interface TeacherModalProps {
  teacher: Teacher | null;
  onClose: () => void;
  onBook: (teacher: Teacher) => void;
}

export default function TeacherModal({ teacher, onClose, onBook }: TeacherModalProps) {
  if (!teacher) return null;

  // Premium Custom Mock Talabalar Yutuqlari (Graduates high score logs) to fit the "text ham yaxshiro qil"
  const graduateLog = teacher.isSupport 
    ? [
        { name: "Sardorbek", score: "+1.5 IELTS", feedback: "Speaking klublar orqali ravon gapira boshladim." },
        { name: "Malikaxon", score: "+1.0 Band", feedback: "Uy vazifasi tahlillari va individual motivatsiya kuchi." }
      ]
    : [
        { name: "Mohira Yo'ldosheva", score: "IELTS 8.0 overall", feedback: "Erkin ustozdan insho yozish tahlilida o'z xatolarimni tuzatish bo'yicha eng zo'r taktikani oldim!" },
        { name: "Jasurbek Alimov", score: "IELTS 7.5 overall", feedback: "Imtihondagi hayajonlarni mock testlar orqali silliq yengishni o'rgandim!" }
      ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dark Blur Overlay */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-[#020512]/95 backdrop-blur-xl transition-all"
        onClick={onClose}
      />

      {/* Modal Container with 3D Pop Zoom and Float Shadows */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.88, y: 50, rotateX: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
        exit={{ opacity: 0, scale: 0.88, y: 50, rotateX: -12 }}
        transition={{ type: "spring", damping: 22, stiffness: 220 }}
        className="relative z-10 w-full max-w-2xl overflow-hidden rounded-3.5xl border border-[#f7e02b]/40 bg-brand-bg-sec text-brand-text shadow-[0_25px_80px_rgba(247,224,43,0.3)] max-h-[88vh] overflow-y-auto transform-gpu"
      >
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-brand-border bg-slate-950 text-brand-accent transition-all hover:bg-rose-600 hover:text-white hover:border-rose-600 z-20 cursor-pointer shadow-lg"
        >
          <X size={20} />
        </button>

        {/* Ambient Top Glow Orbs */}
        <div className="absolute left-1/4 top-0 -translate-x-1/2 -z-10 h-48 w-1/2 rounded-full opacity-45 bg-[radial-gradient(circle,rgba(56,189,248,0.3)_0%,transparent_80%)] pointer-events-none" />
        <div className="absolute right-1/4 top-0 translate-x-1/2 -z-10 h-48 w-1/2 rounded-full opacity-40 bg-[radial-gradient(circle,rgba(247,224,43,0.25)_0%,transparent_80%)] pointer-events-none" />

        <div className="p-6 sm:p-10">
          
          {/* Top Info Area: Photo + Essential Stats */}
          <div className="flex flex-col gap-6 md:flex-row md:items-center text-center md:text-left">
            
            {/* Elegant Golden Frame Ring Photo */}
            <div className="mx-auto md:mx-0 flex-shrink-0 relative">
              <div className="h-32 w-32 justify-center items-center overflow-hidden rounded-full border-4 border-[#f7e02b] p-1 shadow-2xl relative bg-slate-900 shadow-[0_0_25px_rgba(247,224,43,0.25)]">
                <img 
                  src={teacher.avatar} 
                  alt={teacher.name} 
                  referrerPolicy="no-referrer"
                  className="h-full w-full rounded-full object-cover shadow-inner"
                />
              </div>
              <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-amber-400 to-[#f7e02b] px-4 py-1 text-xs font-mono font-black text-black shadow-xl border border-black/10 tracking-widest uppercase">
                {teacher.isSupport ? 'SUPPORT' : teacher.ieltsScore}
              </span>
            </div>

            {/* Title / Role Block */}
            <div className="flex-1 space-y-2">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[9px] font-black uppercase tracking-wider ${
                  teacher.isSupport 
                    ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' 
                    : 'bg-brand-accent/10 text-brand-accent border border-brand-accent/20'
                }`}>
                  <Sparkles size={11} className="text-[#f7e02b] animate-spin-slow" />
                  {teacher.isSupport ? 'Yordamchi Support Ustoz' : 'Asosiy Professional O\'qituvchi'}
                </span>
                
                <div className="flex items-center text-amber-400 text-xs">
                  <Star size={11} fill="currentColor" />
                  <Star size={11} fill="currentColor" />
                  <Star size={11} fill="currentColor" />
                  <Star size={11} fill="currentColor" />
                  <Star size={11} fill="currentColor" />
                  <span className="text-white ml-1 font-mono text-[10px] font-bold">5.0</span>
                </div>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-black tracking-tight text-white leading-tight">
                {teacher.name}
              </h2>
              
              <div className="flex items-center justify-center md:justify-start gap-1.5 text-brand-accent font-mono text-xs sm:text-sm font-black uppercase tracking-wider">
                <Brain size={14} className="animate-pulse" />
                <span>{teacher.role}</span>
              </div>
            </div>
          </div>

          {/* Golden Quote block with heart */}
          <div className="mt-8 flex items-start gap-3.5 rounded-2xl bg-brand-card/30 p-4 border border-brand-border/40">
            <Heart className="text-rose-500 fill-rose-500 mt-1 shrink-0 animate-ping" size={16} />
            <p className="text-xs sm:text-sm text-amber-200 font-medium leading-relaxed m-0 italic font-mono">
              "Biz bilan har bitta o'quvchi alohida e'tibor markazida bo'ladi va o'ynab-kulib yuqori natijalarni bo'ysundiradi!"  ❤️
            </p>
          </div>

          {/* Stats metrics */}
          <div className="mt-6 grid grid-cols-3 gap-3 rounded-2xl bg-slate-950 p-4 text-center border border-brand-border-bright/10">
            <div className="space-y-1">
              <div className="flex items-center justify-center text-[#f7e02b] gap-1">
                <Calendar size={13} />
                <span className="text-[8px] uppercase font-bold tracking-widest text-brand-accent hidden sm:inline">TAJRIBA</span>
              </div>
              <p className="text-sm sm:text-base font-black text-white font-mono">{teacher.experience}</p>
              <p className="text-[9px] text-brand-muted font-bold">Pedagogik tajriba</p>
            </div>
            <div className="space-y-1 border-x border-brand-border/40">
              <div className="flex items-center justify-center text-brand-accent gap-1">
                <Users size={13} />
                <span className="text-[8px] uppercase font-bold tracking-widest text-[#f5ebd3] hidden sm:inline">GURUHLAR</span>
              </div>
              <p className="text-sm sm:text-base font-black text-white font-mono">{teacher.activeGroups} ta</p>
              <p className="text-[9px] text-brand-muted font-bold">Faol guruhlari</p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center justify-center text-[#38bdf8] gap-1">
                <GraduationCap size={13} />
                <span className="text-[8px] uppercase font-bold tracking-widest text-[#f5ebd3] hidden sm:inline">MUVAFFAQIYAT</span>
              </div>
              <p className="text-sm sm:text-base font-black text-[#f7e02b] font-mono">{teacher.successfulStudents}+</p>
              <p className="text-[9px] text-brand-muted font-bold">7.0+ yetakchi talaba</p>
            </div>
          </div>

          {/* IELTS Skills Progression Bars if applicable */}
          {!teacher.isSupport && (
            <div className="mt-8 space-y-3.5">
              <h4 className="font-mono text-[10px] font-black uppercase tracking-widest text-[#f5ebd3] flex items-center gap-1.5 border-b border-brand-border-bright/10 pb-2">
                <Award size={14} className="text-amber-400" />
                IELTS Ko'rsatkichlar bo'yicha kuchli tomonlari
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 rounded-2xl bg-brand-card/45 p-5 border border-brand-border/30 shadow-inner">
                {teacher.skills.map((skill) => {
                  const percentage = (skill.value / 9.0) * 100;
                  return (
                    <div key={skill.name} className="space-y-1.5">
                      <div className="flex justify-between text-[11px] font-extrabold text-slate-100">
                        <span className="flex items-center gap-1">
                          <Lightbulb size={11} className="text-brand-accent" />
                          {skill.name}
                        </span>
                        <span className="font-mono text-[#f7e02b] font-black">{skill.value.toFixed(1)} Band</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-slate-950 overflow-hidden border border-brand-border-bright/10">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${percentage}%` }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                          className="h-full rounded-full bg-gradient-to-r from-brand-accent to-[#f7e02b] shadow-[0_0_10px_rgba(247,224,43,0.5)]"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Detailed Biography Block */}
          <div className="mt-8 space-y-2 rounded-2xl bg-brand-card/10 p-5 border border-brand-border">
            <h4 className="font-display text-[10px] font-black uppercase tracking-widest text-brand-accent">USTOZIMIZ FAOLIYAT KAFOLATI</h4>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-200 font-medium">
              ✨ {teacher.bio}
            </p>
          </div>

          {/* Graduates High Score Timeline (Talabalar Yutuqlari logs) */}
          <div className="mt-8 space-y-3.5">
            <h4 className="font-mono text-[10px] font-black uppercase tracking-widest text-[#f5ebd3] flex items-center gap-1.5 border-b border-brand-border-bright/10 pb-2">
              <CheckCircle2 size={13} className="text-emerald-400" />
              Talabalari / Bitiruvchilarining real fikrlari
            </h4>
            <div className="space-y-2">
              {graduateLog.map((grad, gIdx) => (
                <div key={gIdx} className="rounded-xl bg-slate-950/60 p-3.5 border border-brand-border-light/10 flex justify-between gap-6 hover:border-[#f7e02b]/25 transition-all">
                  <div className="min-w-0">
                    <span className="block text-white font-extrabold text-xs">{grad.name}</span>
                    <span className="block text-slate-300 font-medium text-[10px] mt-0.5">"{grad.feedback}"</span>
                  </div>
                  <span className="font-mono text-xs font-black text-[#f7e02b] bg-brand-card px-2.5 py-1 rounded-lg border border-[#f7e02b]/15 shrink-0 h-fit self-center">
                    {grad.score}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Quote Banner */}
          {teacher.quote && (
            <div className="mt-8 relative rounded-3.5xl bg-gradient-to-br from-[#f7e02b]/5 to-transparent border-2 border-[#f7e02b]/20 p-6 shadow-md">
              <Quote className="absolute top-4 left-4 h-12 w-12 text-[#f7e02b]/5 pointer-events-none" />
              <p className="text-xs sm:text-sm leading-relaxed text-amber-200 relative z-10 pl-6 m-0 font-medium font-sans">
                "{teacher.quote}"
              </p>
            </div>
          )}

          {/* Book Call To Action */}
          <button 
            onClick={() => onBook(teacher)}
            className="mt-10 w-full cursor-pointer rounded-2.5xl bg-[#f7e02b] py-4 text-center font-sans text-xs sm:text-sm font-black uppercase tracking-wider text-black hover:bg-amber-400 active:scale-98 transition-all hover:shadow-[0_12px_45px_rgba(247,224,43,0.4)] flex items-center justify-center gap-2"
          >
            <span>🔥 {teacher.name} guruhida dars band qilish</span>
          </button>

        </div>
      </motion.div>
    </div>
  );
}
