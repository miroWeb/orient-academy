/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Award, 
  Eye, 
  Sparkles, 
  Trophy, 
  X,
  Search
} from 'lucide-react';

import resultOverall7 from '../assets/images/orient_result_overall_7_1780401985003.png';
import resultAmirbek from '../assets/images/result_amirbek_1780402010222.png';
import resultDilshod from '../assets/images/result_dilshod_1780402028928.png';
import resultSadoqat from '../assets/images/result_sadoqat_1780402046689.png';
import resultDilnura from '../assets/images/result_dilnura_1780402065097.png';

interface CertificateResult {
  id: number;
  image: string;
  studentName: string;
  subTitle: string;
  overallBand: string;
  cropPosition: string;
  scores: {
    listening: string;
    reading: string;
    writing: string;
    speaking: string;
  };
}

export default function ResultsSlider() {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState('');

  const results: CertificateResult[] = [
    {
      id: 2,
      image: resultOverall7,
      studentName: "🏆 ORIENT RESULTS",
      subTitle: "4 ta IELTS 7.0 Tantanasi!",
      overallBand: "IELTS 7.0+",
      cropPosition: "object-center",
      scores: { listening: "8.5", reading: "7.5", writing: "6.5", speaking: "6.5" }
    },
    {
      id: 3,
      image: resultAmirbek,
      studentName: "Amirbek Kholmatov",
      subTitle: "Muvaffaqiyatli Bitiruvchimiz",
      overallBand: "Overall 7.0",
      cropPosition: "object-center",
      scores: { listening: "8.5", reading: "6.5", writing: "6.0", speaking: "6.0" }
    },
    {
      id: 4,
      image: resultDilshod,
      studentName: "Dilshod Abdugapparov",
      subTitle: "Muvaffaqiyatli Bitiruvchimiz",
      overallBand: "Overall 7.0",
      cropPosition: "object-center",
      scores: { listening: "7.5", reading: "7.0", writing: "6.0", speaking: "6.5" }
    },
    {
      id: 5,
      image: resultSadoqat,
      studentName: "Sadoqatxon Nabijonova",
      subTitle: "Muvaffaqiyatli Bitiruvchimiz",
      overallBand: "Overall 7.0",
      cropPosition: "object-center",
      scores: { listening: "7.5", reading: "7.5", writing: "6.5", speaking: "6.0" }
    },
    {
      id: 6,
      image: resultDilnura,
      studentName: "Dilnura Tursoatova",
      subTitle: "Muvaffaqiyatli Bitiruvchimiz",
      overallBand: "Overall 7.0",
      cropPosition: "object-center",
      scores: { listening: "7.0", reading: "7.0", writing: "6.5", speaking: "6.5" }
    }
  ];

  // We duplicate the list to ensure infinite smooth marquee looping
  const combinedResults = [...results, ...results, ...results];

  const openLightbox = (image: string) => {
    setLightboxImage(image);
    setIsLightboxOpen(true);
  };

  return (
    <div className="space-y-6 w-full overflow-hidden" id="results-slider-root">
      
      {/* Decorative top description label */}
      <div className="flex items-center justify-between px-2">
        <span className="flex items-center gap-1 text-[11px] font-mono font-bold text-[#f7e02b]">
          <Sparkles size={12} className="animate-spin text-amber-400" />
          Kattalashtirish uchun rasm ustiga bosing
        </span>
        <span className="text-[10px] font-mono text-brand-muted/70 uppercase">Sekin o'ngga harakatlanadi</span>
      </div>

      {/* Infinite loop overflow container wrapper with gradient fades on edges */}
      <div className="relative w-full overflow-hidden py-4">
        
        {/* Soft Left and Right Ambient Overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-brand-bg to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-brand-bg to-transparent z-10 pointer-events-none" />

        {/* Endless Marquee Track */}
        <div className="animate-marquee-right flex gap-3 sm:gap-6 cursor-zoom-in">
          {combinedResults.map((item, index) => (
            <div 
              key={`${item.id}-${index}`}
              onClick={() => openLightbox(item.image)}
              className="group relative flex-shrink-0 w-[145px] sm:w-[280px] rounded-2xl sm:rounded-3xl border border-brand-accent/25 bg-brand-bg-sec/90 p-2 sm:p-3.5 shadow-xl transition-all duration-300 hover:scale-[1.08] hover:border-brand-accent hover:shadow-[0_12px_30px_rgba(247,224,43,0.15)] overflow-hidden hover:z-20 transform-gpu"
            >
              {/* Lupa / Magnifying glass overlay indicators when hovered */}
              <div className="absolute inset-0 bg-black/45 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10">
                <div className="h-6 w-6 sm:h-10 sm:w-10 flex items-center justify-center rounded-full bg-[#f7e02b] text-black shadow-lg">
                  <Search size={12} className="animate-pulse sm:size-[18px]" />
                </div>
              </div>

              {/* Main Certificate Visual */}
              <div className="relative w-full h-[100px] sm:h-[210px] rounded-xl sm:rounded-2xl overflow-hidden bg-brand-bg border border-brand-border-light">
                <img 
                  referrerPolicy="no-referrer"
                  src={item.image}
                  alt={item.studentName}
                  className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${item.cropPosition}`}
                />
                
                {/* Visual gradients to soften borders */}
                <div className="absolute top-0 inset-x-0 h-4 sm:h-6 bg-gradient-to-b from-[#020617]/40 to-transparent pointer-events-none" />
                <div className="absolute bottom-0 inset-x-0 h-4 sm:h-6 bg-gradient-to-t from-[#020617]/60 to-transparent pointer-events-none" />

                {/* Score badge indicator overlay */}
                <span className="absolute bottom-1 left-1 sm:bottom-2 sm:left-2 inline-flex items-center gap-0.5 sm:gap-1 rounded-md sm:rounded-lg bg-[#f7e02b] px-1 py-0.5 sm:px-2 sm:py-1 text-[7px] sm:text-[9px] font-black text-black shadow-lg">
                  <Award size={8} className="sm:size-2.5" />
                  <span>{item.overallBand}</span>
                </span>
              </div>

              {/* Text metadata */}
              <div className="mt-2 sm:mt-3.5 space-y-1 sm:space-y-2">
                <div>
                  <h4 className="font-display text-[10px] sm:text-xs md:text-sm font-extrabold text-white leading-snug truncate">
                    {item.studentName}
                  </h4>
                  <p className="text-[7.5px] sm:text-[10px] text-brand-muted font-bold truncate">
                    {item.subTitle}
                  </p>
                </div>

                {/* IELTS Breakdown details */}
                <div className="grid grid-cols-4 gap-0.5 pt-1.5 sm:pt-2 border-t border-brand-accent/10">
                  {[
                    { label: "L", val: item.scores.listening },
                    { label: "R", val: item.scores.reading },
                    { label: "W", val: item.scores.writing },
                    { label: "S", val: item.scores.speaking }
                  ].map((sc, scIdx) => (
                    <div key={scIdx} className="text-center rounded-md sm:rounded-lg bg-brand-card/30 py-0.5 sm:py-1 border border-brand-accent/5">
                      <span className="block font-mono text-[6px] sm:text-[8px] text-brand-muted/80 tracking-normal font-extrabold">{sc.label}</span>
                      <span className="block font-display text-[8px] sm:text-[10px] font-black text-white">{sc.val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Touch SWIPE GUIDELINE */}
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#38bdf8]/5 px-4 py-1.5 border border-brand-border text-[10px] text-brand-accent font-black font-mono">
          <Trophy size={11} className="text-[#f7e02b] animate-bounce" />
          KURSOR BILAN RUSTIGA KELIB KO'RING — HARAKAT TO'XTAYDI VA LUPA CHIQADI
        </span>
      </div>

      {/* Lightbox Zoom-in certificate Modal */}
      {isLightboxOpen && (
        <div 
          onClick={() => setIsLightboxOpen(false)}
          className="fixed inset-0 bg-black/95 flex items-center justify-center p-4 sm:p-6 z-[60] backdrop-blur-md"
        >
          {/* Modal content wrapper */}
          <div 
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-xl w-full bg-brand-bg rounded-3xl border border-brand-accent/30 p-4 shadow-2xl flex flex-col items-center animate-zoom-in"
          >
            {/* Close button */}
            <button 
              onClick={() => setIsLightboxOpen(false)}
              className="absolute top-4 right-4 h-10 w-10 flex items-center justify-center rounded-xl bg-brand-card text-white hover:bg-rose-600 transition-all border border-brand-accent/15 cursor-pointer z-10"
              title="Yopish"
            >
              <X size={18} />
            </button>

            {/* IELTS Image render scroll */}
            <div className="w-full max-h-[75vh] overflow-y-auto rounded-2xl border border-brand-border bg-black mt-12 pb-2">
              <img 
                referrerPolicy="no-referrer"
                src={lightboxImage} 
                alt="IELTS Zoom Preview" 
                className="w-full h-auto object-contain object-top"
              />
            </div>

            {/* Verification label footer */}
            <p className="text-[10px] font-mono font-bold text-amber-300 mt-4 uppercase tracking-widest text-center">
              ZOOM DETALLARI: TIZIM TARAFIDAN TASDIQLANGAN HAQIQIY IELTS SERTIFIKATI!
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
