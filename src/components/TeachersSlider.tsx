/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Teacher } from '../types';
import { TEACHERS } from '../data';
import { Star, Sparkles, Award } from 'lucide-react';
import { motion } from 'motion/react';

interface TeachersSliderProps {
  onSelectTeacher: (teacher: Teacher) => void;
}

export default function TeachersSlider({ onSelectTeacher }: TeachersSliderProps) {
  // Triple the teachers array to create an infinite continuous marquee
  const sliderTeachers = [...TEACHERS, ...TEACHERS, ...TEACHERS];

  return (
    <div id="teachers-marquee-root" className="w-full overflow-hidden py-10 relative">
      {/* Background Soft Shadows / Lighting */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-brand-bg to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-brand-bg to-transparent z-10 pointer-events-none" />

      {/* Endless Rightward Marquee Track */}
      <div className="animate-marquee-right flex gap-3 sm:gap-7 cursor-pointer hover:[animation-play-state:paused] py-4 items-center">
        {sliderTeachers.map((teacher, index) => {
          // Asynchronous float parameters so they don't move in sync
          const floatDuration = 3.8 + (index % 5) * 0.55;
          const floatDelay = (index % 4) * 0.3;

          return (
            <motion.div
              key={`${teacher.id}-${index}`}
              onClick={() => onSelectTeacher(teacher)}
              animate={{ y: [0, -7, 0], x: [0, (index % 2 === 0 ? 3 : -3), 0] }}
              transition={{
                repeat: Infinity,
                duration: floatDuration,
                delay: floatDelay,
                ease: "easeInOut"
              }}
              className="group relative flex-shrink-0 w-[145px] sm:w-[300px] rounded-2xl sm:rounded-3xl border border-brand-accent/25 bg-brand-bg-sec/90 p-2 sm:p-5.5 shadow-xl transition-all duration-500 hover:scale-[1.06] hover:border-brand-accent hover:shadow-[0_15px_35px_rgba(20,145,145,0.25)] overflow-hidden transform-gpu"
            >
              {/* Glossy top-light indicator overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#149191]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              {/* Premium Brand Logo Stamp (Teal circle with 3 curves from the image) */}
              <div className="absolute top-2 left-2 sm:top-3.5 sm:left-3.5 z-10">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
                  className="h-5 w-5 sm:h-9 sm:w-9 rounded-full bg-[#149191] border border-white/25 flex items-center justify-center shadow-md hover:scale-110 transition-transform"
                >
                  <svg
                    viewBox="0 0 100 100"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-3 w-3 sm:h-6 sm:w-6 drop-shadow-[0_1px_3px_rgba(255,255,255,0.3)]"
                  >
                    {/* Stroke 1 */}
                    <path
                      d="M 26 44 L 43 34 C 45 33, 47 33, 49 33.5 L 72 39"
                      stroke="white"
                      strokeWidth="11"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* Stroke 2 */}
                    <path
                      d="M 35 52 L 44 46 C 46 45, 48 45, 49 45.2 L 62 48"
                      stroke="white"
                      strokeWidth="11"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* Stroke 3 */}
                    <path
                      d="M 27 61 L 43 62 C 45 62, 47 61, 49 59.5 L 53 56"
                      stroke="white"
                      strokeWidth="11"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.div>
              </div>

              {/* Rating Star Badge aligned to upper right */}
              <div className="absolute top-2 right-2 sm:top-3.5 sm:right-3.5 h-4.5 w-9 sm:h-6.5 sm:w-13 rounded-full bg-[#149191]/30 backdrop-blur-md flex items-center justify-center gap-0.5 border border-brand-accent/20 select-none z-10 w-9.5 sm:w-13">
                <Star size={7} className="text-[#f7e02b] sm:size-2.5" fill="currentColor" />
                <span className="font-mono text-[7px] sm:text-[10px] font-black text-[#f7e02b]">5.0</span>
              </div>

              {/* Float visual top accent bar */}
              <div className="absolute top-0 inset-x-8 h-[2px] bg-gradient-to-r from-transparent via-brand-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Avatar block with premium dual ring & glowing border */}
              <div className="relative mx-auto h-14 w-14 sm:h-28 sm:w-28 rounded-full p-0.5 sm:p-1 bg-gradient-to-br from-brand-border-bright to-transparent group-hover:from-brand-accent group-hover:to-[#f7e02b] transition-all duration-500 shadow-md mt-4 sm:mt-6">
                <div className="h-full w-full rounded-full overflow-hidden bg-brand-card">
                  <img
                    src={teacher.avatar}
                    alt={teacher.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover group-hover:scale-108 transition-all duration-700"
                  />
                </div>
                
                {/* Score label badge (looks exactly like elite IELTS certificate score block) */}
                <span className="absolute -bottom-0.5 -right-0.5 flex h-5.5 w-5.5 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-gradient-to-tr from-[#149191] via-[#0dd4cd] to-amber-500 text-[8px] sm:text-[11px] font-mono font-black text-white border border-[#094541] sm:border-2 shadow-xl animate-pulse">
                  {teacher.ieltsScore.replace('IELTS ', '')}
                </span>
              </div>

              {/* Meta Text details */}
              <div className="mt-3 sm:mt-5 text-center space-y-0.5 sm:space-y-1.5 font-sans">
                <span className="font-mono text-[7px] sm:text-[9.5px] font-black uppercase text-brand-accent tracking-widest block bg-[#149191]/15 py-0.5 rounded border border-brand-accent/20 truncate">
                  ⭐ {teacher.role.replace(' IELTS', '')}
                </span>
                
                <h4 className="font-display text-[10px] sm:text-lg font-black text-white group-hover:text-amber-300 transition-colors truncate">
                  {teacher.name}
                </h4>

                <p className="text-[8px] sm:text-[11px] text-brand-muted font-bold truncate">
                  📚 Tajriba: {teacher.experience} • {teacher.activeGroups} ta guruh
                </p>

                {/* Highly structured IELTS score details preview on bottom */}
                <div className="grid grid-cols-4 gap-0.5 mt-2 sm:mt-3.5 pt-1.5 sm:pt-2 border-t border-brand-accent/15">
                  {teacher.skills?.map((sk, skIdx) => (
                    <div key={skIdx} className="text-center rounded-md sm:rounded-lg bg-brand-card/45 py-0.5 sm:py-1 border border-white/5">
                      <span className="block font-mono text-[6px] sm:text-[8px] text-brand-muted/80 tracking-normal font-black uppercase">{sk.name.substring(0, 1)}</span>
                      <span className="block font-display text-[8px] sm:text-[11px] font-black text-[#f7e02b]">{sk.value.toFixed(1)}</span>
                    </div>
                  ))}
                </div>

                {/* Action trigger button */}
                <button className="w-full mt-2.5 sm:mt-3.5 py-1 sm:py-2.5 rounded-lg sm:rounded-xl bg-brand-card hover:bg-brand-accent group-hover:text-black hover:font-black text-brand-accent text-[8px] sm:text-[11px] font-black uppercase tracking-wider border border-brand-accent/20 shadow transition-all cursor-pointer">
                  Batafsil ↗
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Guide notice footer */}
      <div className="text-center mt-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-card/40 px-4 py-1.5 border border-brand-border text-[9px] text-brand-muted font-bold font-mono uppercase">
          <Sparkles size={11} className="text-[#f7e02b] animate-spin-slow" />
          Ustiga kursor keltirganda to'xtaydi va siz batafsil tafsilotlarni ko'rishingiz mumkin
        </span>
      </div>
    </div>
  );
}
