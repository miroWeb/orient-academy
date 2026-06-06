/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, 
  Award, 
  Trophy, 
  Fingerprint, 
  Compass, 
  ShieldCheck, 
  Cpu, 
  Zap, 
  Star, 
  Users, 
  Brain, 
  Map 
} from 'lucide-react';

interface LogoPrinciple {
  id: number;
  num: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
  animationType: 'sway' | 'drawing' | 'radar' | 'magnetic' | 'spring' | 'tilt' | 'pulse' | 'slide' | 'orbit' | 'twist';
}

export default function Atmosphere() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const principles: LogoPrinciple[] = [
    {
      id: 1,
      num: "01",
      title: "IELTS 8.5+ Kafolati",
      desc: "Orient Academy metodikasi bo'yicha rasmiy shartnoma bilan kafolatlangan natijalar tizimi.",
      icon: <Award size={14} className="text-amber-300" />,
      animationType: "sway"
    },
    {
      id: 2,
      num: "02",
      title: "Mukammal Metodika",
      desc: "Har bir o'quvchi xatosini aniq tahlil qilib, 3 barobar tezroq natijaga olib chiquvchi unikal tizim.",
      icon: <Brain size={14} className="text-white" />,
      animationType: "drawing"
    },
    {
      id: 3,
      num: "03",
      title: "CD-IELTS Kompyuter Lab",
      desc: "Haqiqiy kompyuterli imtihon markazi formatida jihozlangan labaratoriyalar va naushniklar.",
      icon: <Cpu size={14} className="text-[#f7e02b]" />,
      animationType: "radar"
    },
    {
      id: 4,
      num: "04",
      title: "Individual Assistent",
      desc: "Speaking guruhlari, kunlik yangi testlar va individual xatolar bilan 24/7 yordam beruvchi support.",
      icon: <Users size={14} className="text-white" />,
      animationType: "magnetic"
    },
    {
      id: 5,
      num: "05",
      title: "Intellektual Oila",
      desc: "Nafaqat dars, balki professional do'stlar va oliy ta'lim maqsadidagi nufuzli hamjamiyat.",
      icon: <Fingerprint size={14} className="text-amber-400" />,
      animationType: "spring"
    },
    {
      id: 6,
      num: "06",
      title: "Jonli Darslik Atmosferasi",
      desc: "Cambridge va Oxford platformalaridan olingan eng so'nggi xalqaro dars materiallari to'plami.",
      icon: <Compass size={14} className="text-white" />,
      animationType: "tilt"
    },
    {
      id: 7,
      num: "07",
      title: "Qat'iy Nazorat & Tekshirish",
      desc: "Har bir uy vazifasi va test o'z vaqtida professional tarzda baholab, natija xabar qilinadi.",
      icon: <ShieldCheck size={14} className="text-[#f7e02b]" />,
      animationType: "pulse"
    },
    {
      id: 8,
      num: "08",
      title: "Bepul Study-Room Tizimi",
      desc: "Darsdan tashqari shinam, toza, shirin kofe va choylar bilan ta'minlangan maxsus dars xonasi.",
      icon: <Map size={14} className="text-white" />,
      animationType: "slide"
    },
    {
      id: 9,
      num: "09",
      title: "IELTS Word Battles",
      desc: "Har hafta oxirida o'quvchilar orasida o'tkaziluvchi unikal intellektual so'z bellashuvlari va mukofotlar.",
      icon: <Trophy size={14} className="text-amber-300" />,
      animationType: "orbit"
    },
    {
      id: 10,
      num: "10",
      title: "Haqiqiy Mock Simulyator",
      desc: "Xalqaro test standartlariga 100% javob beruvchi haqiqiy daraja aniqlash oylik imtihonlari.",
      icon: <Zap size={14} className="text-white" />,
      animationType: "twist"
    }
  ];

  // Render the exact Vector Orient Logo from the uploaded image inside the teal circle backdrop
  const renderOrientLogo = (type: string, isHovered: boolean, cardId: number) => {
    // Custom animation configurations based on "oziga mos animatsiya blan"
    let logoAnimationProps = {};

    switch (type) {
      case 'sway': // Swaying up & down
        logoAnimationProps = {
          animate: isHovered ? { y: [0, -12, 0] } : { y: [0, -4, 0] },
          transition: isHovered 
            ? { repeat: Infinity, duration: 1.5, ease: "easeInOut" } 
            : { repeat: Infinity, duration: 3.5, ease: "easeInOut" }
        };
        break;

      case 'radar': // Pulse pulsing scale and glow
        logoAnimationProps = {
          animate: isHovered ? { scale: [1, 1.2, 1] } : { scale: 1 },
          transition: isHovered ? { repeat: Infinity, duration: 1.2 } : { duration: 0.3 }
        };
        break;

      case 'spring': // Squeezing elastic spring
        logoAnimationProps = {
          animate: isHovered ? { scaleY: [1, 0.75, 1.2, 0.9, 1.1, 1], scaleX: [1, 1.25, 0.8, 1.1, 0.95, 1] } : { scaleY: 1, scaleX: 1 },
          transition: { duration: 0.85, ease: "easeInOut" }
        };
        break;

      case 'twist': // Double rotation twist
        logoAnimationProps = {
          animate: isHovered ? { rotate: [0, -35, 35, -20, 20, 0] } : { rotate: 0 },
          transition: { duration: 1.1, ease: "easeInOut" }
        };
        break;

      case 'slide': // Subtle horizontal sliding
        logoAnimationProps = {
          animate: isHovered ? { x: [0, -10, 10, 0] } : { x: 0 },
          transition: { duration: 0.9, ease: "easeInOut" }
        };
        break;

      default:
        logoAnimationProps = {};
    }

    return (
      <motion.div 
        {...logoAnimationProps}
        className="relative flex items-center justify-center h-24 w-24 rounded-full bg-[#149191] border border-white/20 shadow-[0_10px_25px_rgba(20,145,145,0.45)]"
      >
        {/* Animated outer interactive circle borders depending on category */}
        {type === 'radar' && isHovered && (
          <span className="absolute inset-0 rounded-full border-2 border-[#149191]/80 animate-ping opacity-60" />
        )}
        
        {type === 'orbit' && (
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: isHovered ? 4 : 12, ease: "linear" }}
            className="absolute inset-[2px] rounded-full border border-dashed border-white/35 pointer-events-none"
          />
        )}

        {/* Golden Ring for top features */}
        {(cardId === 1 || cardId === 9) && (
          <div className="absolute inset-[-3px] rounded-full border border-[#f7e02b]/40 animate-pulse pointer-events-none" />
        )}

        {/* Draw on hover variants */}
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`h-14 w-14 drop-shadow-[0_4px_10px_rgba(255,255,255,0.35)] ${
            type === 'tilt' && isHovered ? 'rotate-12 transition-transform duration-300' : ''
          }`}
        >
          {/* Stroke 1 */}
          <motion.path
            d="M 26 44 L 43 34 C 45 33, 47 33, 49 33.5 L 72 39"
            stroke="white"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={type === 'drawing' ? { pathLength: 0.15 } : { pathLength: 1 }}
            animate={type === 'drawing' && isHovered ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
            transition={{ duration: 1.1, ease: "easeInOut" }}
          />
          {/* Stroke 2 */}
          <motion.path
            d="M 35 52 L 44 46 C 46 45, 48 45, 49 45.2 L 62 48"
            stroke="white"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={type === 'drawing' ? { pathLength: 0.15 } : { pathLength: 1 }}
            animate={type === 'drawing' && isHovered ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
            transition={{ duration: 1.1, ease: "easeInOut", delay: 0.1 }}
          />
          {/* Stroke 3 */}
          <motion.path
            d="M 27 61 L 43 62 C 45 62, 47 61, 49 59.5 L 53 56"
            stroke="white"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={type === 'drawing' ? { pathLength: 0.15 } : { pathLength: 1 }}
            animate={type === 'drawing' && isHovered ? { pathLength: [0.15, 1] } : { pathLength: 1 }}
            transition={{ duration: 1.1, ease: "easeInOut", delay: 0.2 }}
          />
        </svg>

        {/* Small subtle badge inside custom items */}
        {isHovered && (
          <span className="absolute bottom-1 bg-white text-[#149191] text-[6px] font-black uppercase tracking-widest px-1 py-0.5 rounded shadow leading-none font-sans">
            ORIENT
          </span>
        )}
      </motion.div>
    );
  };

  return (
    <section id="atmosphere" className="py-24 max-w-7xl mx-auto px-6 z-10 relative">
      
      {/* Background ambient lighting matches teal-cyan glow */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-96 w-[800px] rounded-full bg-[radial-gradient(circle,rgba(20,145,145,0.1)_0%,transparent,transparent)] opacity-80 pointer-events-none" />

      {/* Main Title Section */}
      <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand-accent flex items-center justify-center gap-1.5">
          <Sparkles size={14} className="text-[#f7e02b]" />
          PREMIUM 10 OLTIN STANDARTLARIMIZ
        </span>
        <h3 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
          Sifat Muhiti & <span className="text-brand-accent">10 Ta Premium Tizim</span>
        </h3>
        <p className="font-sans text-sm text-brand-muted font-medium leading-relaxed">
          Kursor yoki barmog'ingiz orqali har bir Orient logotipiga teging! Ularning har biri biz taqdim etuvchi oliy darajali tizimning unikal va jonli ifodasidir.
        </p>
      </div>

      {/* Grid of exactly 10 high-fidelity teal interactive cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4.5 sm:gap-6 relative z-10">
        {principles.map((p) => {
          const isHovered = hoveredId === p.id;

          // Highly stable static values to animate
          const scale = isHovered 
            ? (p.animationType === 'magnetic' || p.animationType === 'pulse' ? 1.06 : 1.04) 
            : 1.0;
            
          const borderColor = isHovered 
            ? p.animationType === 'pulse' 
              ? "rgba(247, 224, 43, 0.75)" 
              : p.animationType === 'magnetic' 
                ? "rgba(56, 189, 248, 0.55)" 
                : "rgba(20, 145, 145, 0.65)" 
            : "rgba(255, 255, 255, 0.05)";

          const rotateY = (p.animationType === 'tilt' && isHovered) ? 12 : 0;
          const rotateX = (p.animationType === 'tilt' && isHovered) ? 8 : 0;
          
          const x = (p.animationType === 'magnetic' && isHovered) ? 4 : 0;
          const y = (p.animationType === 'magnetic' && isHovered) ? -4 : 0;

          return (
            <motion.div
              key={p.id}
              onMouseEnter={() => setHoveredId(p.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => setHoveredId(isHovered ? null : p.id)}
              animate={{
                scale,
                borderColor,
                rotateY,
                rotateX,
                x,
                y
              }}
              transition={{ type: "spring", stiffness: 120, damping: 18 }}
              className="group relative cursor-pointer overflow-hidden rounded-3xl border bg-brand-bg-sec/55 backdrop-blur-md p-4 sm:p-5 flex flex-col items-center justify-between text-center min-h-[300px] shadow-lg hover:shadow-[0_20px_45px_rgba(20,145,145,0.15)] transform-gpu transition-all"
            >
              {/* Decorative Card Ambient Glow and Corner Indicators */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#149191]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              
              {/* Header Numbering & mini icons */}
              <div className="w-full flex items-center justify-between px-1 mb-2.5 z-10 pointer-events-none">
                <span className="font-mono text-[10px] sm:text-xs font-black text-brand-accent group-hover:text-amber-300 transition-colors uppercase">
                  N° {p.num}
                </span>
                <span className="h-5 w-5 rounded-lg bg-brand-card flex items-center justify-center border border-white/10 text-brand-muted">
                  {p.icon}
                </span>
              </div>

              {/* Central Vector Logo representing Orient White on Teal container */}
              <div className="my-3 flex items-center justify-center z-10">
                {renderOrientLogo(p.animationType, isHovered, p.id)}
              </div>

              {/* Text Description Block */}
              <div className="space-y-1.5 mt-2 z-10 font-sans pointer-events-none">
                <h4 className="font-display text-xs sm:text-sm font-black text-white group-hover:text-amber-300 transition-colors tracking-tight leading-snug">
                  {p.title}
                </h4>
                <p className="text-[9px] sm:text-[10.5px] leading-relaxed text-brand-muted font-bold group-hover:text-slate-200 transition-colors m-0 line-clamp-3">
                  {p.desc}
                </p>
              </div>

              {/* Tiny Hover Animation Notice Indicator */}
              <div className="h-1.5 w-full mt-4 flex justify-center items-center pointer-events-none">
                <span className={`h-1.5 rounded-full transition-all duration-300 ${
                  isHovered ? 'w-6 bg-brand-accent' : 'w-1.5 bg-brand-border-bright/35'
                }`} />
              </div>

            </motion.div>
          );
        })}
      </div>

    </section>
  );
}
