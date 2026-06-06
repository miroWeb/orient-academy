/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Course } from '../types';
import { COURSES } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, Calendar, ShieldCheck, Sparkles, Award } from 'lucide-react';

interface CoursesOrbitWheelProps {
  onEnroll: (course: Course) => void;
}

export default function CoursesOrbitWheel({ onEnroll }: CoursesOrbitWheelProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  const activeCourse = COURSES[activeIdx];

  const handleSelectCourse = (idx: number) => {
    setActiveIdx(idx);
  };

  // Compute rotation angle symmetrically (each of the 6 courses takes 60 degrees)
  const rotationAngle = -activeIdx * 60;

  return (
    <div id="courses-orbit-container" className="w-full flex flex-col lg:flex-row items-center gap-12 bg-brand-bg-sec/45 rounded-3xl border border-brand-border-bright/25 p-5 sm:p-10 shadow-2xl relative overflow-hidden backdrop-blur-md">
      
      {/* Absolute Glow accents */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-brand-accent/5 rounded-full filter blur-2xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full filter blur-2xl pointer-events-none" />

      {/* Orbit Visualization Side */}
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center min-h-[340px] sm:min-h-[440px] relative select-none">
        
        <span className="font-mono text-[9px] font-black uppercase text-brand-accent tracking-widest mb-4 inline-block">
          🔴 BOSING • KURS TANLANADI VA ORBITA AYLANADI
        </span>

        {/* Perspective Orbit Screen */}
        <div className="relative w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] flex items-center justify-center transform-gpu">
          
          {/* Orbital path ellipses background representing orbit tracks */}
          <div className="absolute inset-0 rounded-full border border-dashed border-brand-border-bright/20 scale-100 pointer-events-none" />
          <div className="absolute inset-8 rounded-full border border-dotted border-brand-accent/20 scale-95 pointer-events-none" />
          <div className="absolute inset-16 rounded-full border border-brand-border/15 pointer-events-none" />

          {/* Glowing Center Hub with vector Orient logo inside */}
          <div className="absolute h-20 w-20 sm:h-28 sm:w-28 rounded-full bg-slate-950 border-2 border-brand-accent/40 flex flex-col items-center justify-center shadow-[0_0_50px_rgba(247,224,43,0.25)] z-20">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
              className="absolute inset-1.5 sm:inset-2 rounded-full border border-dashed border-amber-400/40"
            />
            {/* The Vector Orient logo elements inside center */}
            <svg
              width="36"
              height="36"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="drop-shadow-[0_2px_12px_rgba(247,224,43,0.5)] sm:w-12 sm:h-12 pointer-events-none"
            >
              <path
                d="M 26 44 L 43 34 C 45 33, 47 33, 49 33.5 L 72 39"
                stroke="#f7e02b"
                strokeWidth="11"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 35 52 L 44 46 C 46 45, 48 45, 49 45.2 L 62 48"
                stroke="#f7e02b"
                strokeWidth="11"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 27 61 L 43 62 C 45 62, 47 61, 49 59.5 L 53 56"
                stroke="#f7e02b"
                strokeWidth="11"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-[7px] sm:text-[9px] font-mono leading-none tracking-widest font-black mt-1 text-amber-300 select-none">ORIENT</span>
          </div>

          {/* Symmetrical Orbit tracks container: Butter smooth 60fps spring rotations */}
          <motion.div 
            animate={{ rotate: rotationAngle }}
            transition={{ type: "spring", stiffness: 75, damping: 17 }}
            className="absolute w-full h-full flex items-center justify-center transform-gpu"
          >
            {COURSES.map((course, idx) => {
              const angle = idx * 60; // 6 courses spaced exactly 60 degrees apart
              const rad = (angle * Math.PI) / 180;
              const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
              const radius = isMobile ? 95 : 135;

              // Grid node coordinates relative to absolute center
              const x = Math.cos(rad) * radius;
              const y = Math.sin(rad) * radius;

              const isActive = activeIdx === idx;
              const isPopular = course.popular;

              return (
                <button
                  key={course.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelectCourse(idx);
                  }}
                  style={{
                    position: 'absolute',
                    left: `calc(50% + ${x}px - 2rem)`, // offsetting width boundary to align center
                    top: `calc(50% + ${y}px - 2rem)`,
                  }}
                  className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center focus:outline-none"
                >
                  <motion.div
                    animate={{ 
                      rotate: -rotationAngle, // Cancels parent container spin to lock text facing straight up!
                      scale: isActive ? 1.25 : 0.9,
                    }}
                    transition={{ type: "spring", stiffness: 75, damping: 17 }}
                    className={`relative w-full h-full rounded-full flex flex-col items-center justify-center bg-slate-950 border text-center cursor-pointer select-none ${
                      isActive 
                        ? 'border-[#f7e02b] shadow-[0_0_30px_rgba(247,224,43,0.45)] z-30' 
                        : isPopular 
                          ? 'border-brand-accent/60 shadow-[0_0_15px_rgba(56,189,248,0.15)] hover:border-brand-accent'
                          : 'border-brand-border-bright hover:border-brand-accent'
                    }`}
                  >
                    {/* Course Badge Level */}
                    <span className={`text-[6px] sm:text-[8px] font-mono font-black tracking-wider px-1 py-0.5 rounded leading-none ${
                      isActive 
                        ? 'bg-[#f7e02b] text-black font-extrabold' 
                        : 'bg-brand-card text-brand-accent'
                    }`}>
                      {course.level}
                    </span>

                    {/* Highly compressed course titles */}
                    <span className="font-display text-[7px] sm:text-[9px] font-black text-white leading-tight mt-1 px-1 block truncate max-w-full">
                      {course.title.replace(' English', '').replace(' Course', '')}
                    </span>

                    {/* Glow and ping alerts */}
                    {isPopular && !isActive && (
                      <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#f7e02b] opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#f7e02b]"></span>
                      </span>
                    )}

                    {/* Active pulse */}
                    {isActive && (
                      <span className="absolute bottom-1 px-1.5 h-1 w-1 bg-amber-400 rounded-full animate-ping" />
                    )}
                  </motion.div>
                </button>
              );
            })}
          </motion.div>

        </div>
      </div>

      {/* Course Description Card Side */}
      <div className="w-full lg:w-1/2 flex flex-col min-h-[380px] justify-between relative border-t lg:border-t-0 lg:border-l border-brand-border-bright/20 pt-8 lg:pt-0 lg:pl-10">
        
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCourse.id}
            initial={{ opacity: 0, x: 25, y: 10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: -25, y: -10 }}
            transition={{ type: 'spring', damping: 20, stiffness: 150 }}
            className="space-y-5"
          >
            {/* Header Badge */}
            <div className="flex items-center gap-2.5">
              <span className="px-3 py-1 bg-[#f7e02b]/10 text-amber-300 font-mono text-[10px] font-extrabold uppercase border border-amber-300/25 rounded-lg tracking-wider">
                MAQSAD: {activeCourse.aim}
              </span>
              {activeCourse.popular && (
                <span className="px-2.5 py-0.5 bg-brand-accent/15 text-brand-accent font-mono text-[9px] font-extrabold uppercase border border-brand-accent/20 rounded-lg tracking-widest animate-pulse flex items-center gap-1">
                  <Award size={10} /> POPULAR
                </span>
              )}
            </div>

            {/* Title */}
            <div>
              <h4 className="font-display text-2xl sm:text-4xl font-black text-white leading-tight">
                {activeCourse.title}
              </h4>
              <p className="font-sans text-xs sm:text-sm text-brand-accent font-bold italic mt-1 pb-2 border-b border-brand-border-bright/10 m-0">
                "{activeCourse.tagline}"
              </p>
            </div>

            {/* Parameters Timeline Row */}
            <div className="grid grid-cols-3 gap-3.5 pt-1.5">
              <div className="rounded-xl bg-brand-card/30 p-2 sm:p-3 border border-slate-900/40 text-center">
                <span className="block text-[8px] font-mono tracking-wider text-brand-muted font-bold uppercase">Davomiyligi</span>
                <span className="font-display text-[11px] sm:text-xs font-black text-white flex items-center justify-center gap-1 mt-0.5">
                  <Clock size={11} className="text-brand-accent shrink-0" />
                  {activeCourse.duration}
                </span>
              </div>
              <div className="rounded-xl bg-brand-card/30 p-2 sm:p-3 border border-slate-900/40 text-center">
                <span className="block text-[8px] font-mono tracking-wider text-brand-muted font-bold uppercase">Dars soatlari</span>
                <span className="font-display text-[11px] sm:text-xs font-black text-white flex items-center justify-center gap-1 mt-0.5">
                  <Calendar size={11} className="text-brand-accent shrink-0 text-amber-400" />
                  {activeCourse.frequency}
                </span>
              </div>
              <div className="rounded-xl bg-brand-card/30 p-2 sm:p-3 border border-slate-900/40 text-center">
                <span className="block text-[8px] font-mono tracking-wider text-brand-muted font-bold uppercase">Oylik To'lov</span>
                <span className="font-display text-[11px] sm:text-xs font-black text-white flex items-center justify-center gap-1 mt-0.5">
                  <span className="text-[#f7e02b] text-[10px] select-none font-bold">UZS</span>
                  {activeCourse.price} so'm
                </span>
              </div>
            </div>

            {/* Feature lists itemized */}
            <div className="space-y-2 pt-1.5">
              <span className="block font-mono text-[9px] font-black tracking-widest text-[#f5ebd3] uppercase">
                Dasturning barcha afzalliklari va kafolatlari:
              </span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px] sm:text-xs font-medium text-slate-300">
                {activeCourse.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-1.5 leading-relaxed bg-brand-card/10 border border-brand-border-light/10 p-2 rounded-xl">
                    <ShieldCheck size={13} className="text-brand-accent mt-0.5 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

          </motion.div>
        </AnimatePresence>

        {/* Enroll Call To Action */}
        <button
          onClick={() => onEnroll(activeCourse)}
          className="mt-6 w-full cursor-pointer rounded-2xl bg-[#f7e02b] py-3.5 text-center font-sans text-xs sm:text-sm font-black uppercase tracking-wider text-[#020617] hover:bg-amber-400 active:scale-98 transition-all hover:shadow-[0_8px_30px_rgba(247,224,43,0.3)] flex items-center justify-center gap-2"
        >
          <Sparkles size={14} className="text-[#020617] animate-spin-slow" />
          <span>{activeCourse.title} kursiga Bepul Dars band etish</span>
        </button>

      </div>

    </div>
  );
}
