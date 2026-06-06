/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Send, 
  Users, 
  GraduationCap, 
  Star, 
  Award, 
  CheckCircle2, 
  MapPin, 
  Navigation, 
  Compass, 
  BookOpen, 
  Sparkles, 
  Clock, 
  CalendarDays, 
  ChevronDown, 
  Menu, 
  X, 
  Instagram, 
  Check, 
  ChevronRight,
  TrendingUp,
  FileText,
  Moon,
  Leaf,
  Crown
} from 'lucide-react';

import { 
  CONTACT_INFO, 
  COURSES, 
  TEACHERS, 
  SUPPORT_TEACHERS, 
  REVIEWS, 
  FAQS 
} from './data';
import { Course, Teacher, FAQ } from './types';

// Components
import TeacherCard from './components/TeacherCard';
import TeacherModal from './components/TeacherModal';
import CourseCard from './components/CourseCard';
import ContactForm from './components/ContactForm';
import MapEmbed from './components/MapEmbed';
import Atmosphere from './components/Atmosphere';
import OrientLogo from './components/OrientLogo';
import ResultsSlider from './components/ResultsSlider';
import { motion, AnimatePresence } from 'motion/react';
import Preloader from './components/Preloader';
import CoursesOrbitWheel from './components/CoursesOrbitWheel';
import TeachersSlider from './components/TeachersSlider';
import InteractiveFaqWidget from './components/InteractiveFaqWidget';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 80,
      damping: 15,
    },
  },
};

export default function App() {
  const [introLoading, setIntroLoading] = useState(true);

  // Stop background scroll during preloader
  useEffect(() => {
    if (introLoading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [introLoading]);

  // Navigation active links & mobile menu state
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Theme State: 'emerald' (traditional high-fidelity green), 'dark' (slate-blue), or 'royal' (luxury purple/gold)
  const [theme, setTheme] = useState<'emerald' | 'dark' | 'royal'>(() => {
    const saved = localStorage.getItem('orient-theme');
    if (saved === 'dark' || saved === 'emerald' || saved === 'royal') return saved as 'emerald' | 'dark' | 'royal';
    return 'emerald';
  });

  useEffect(() => {
    document.documentElement.classList.remove('dark', 'royal');
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (theme === 'royal') {
      document.documentElement.classList.add('royal');
    }
    localStorage.setItem('orient-theme', theme);
  }, [theme]);

  // Form Pre-fill handlers
  const [selectedCourseForForm, setSelectedCourseForForm] = useState<Course | null>(null);
  const [selectedTeacherForForm, setSelectedTeacherForForm] = useState<Teacher | null>(null);

  // Support teachers bouncing sequence tracker
  const [leapingSupportIdx, setLeapingSupportIdx] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setLeapingSupportIdx(prev => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Full Details popup modal handler (User clicking a teacher)
  const [selectedTeacherForDetails, setSelectedTeacherForDetails] = useState<Teacher | null>(null);

  // FAQ accordion open IDs
  const [openFaqId, setOpenFaqId] = useState<string>('faq-1');

  // Custom Toast notifications
  const [toast, setToast] = useState<{ show: boolean; msg: string; type: 'success' | 'info' }>({
    show: false,
    msg: '',
    type: 'success'
  });

  // Scroll detection to update header styling & active links
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Section tracker
      const sections = ['home', 'why', 'courses', 'atmosphere', 'teachers', 'results', 'faq', 'contact'];
      const scrollPos = window.scrollY + 150;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const triggerToast = (msg: string, type: 'success' | 'info' = 'success') => {
    setToast({ show: true, msg, type });
    setTimeout(() => setToast(prev => ({ ...prev, show: false })), 6000);
  };

  const handleBookFromTeacher = (teacher: Teacher) => {
    setSelectedTeacherForForm(teacher);
    // Auto-select corresponding course if possible
    if (teacher.isSupport) {
      // support teachers assist with General english and speaking practice, we can auto select a default
      const defaultCourse = COURSES.find(c => c.id === 'pre-ielts');
      if (defaultCourse) setSelectedCourseForForm(defaultCourse);
    } else {
      const bestCourseMatch = COURSES.find(c => c.id === 'ielts') || COURSES[0];
      setSelectedCourseForForm(bestCourseMatch);
    }
    
    // Close teacher modal and scroll to contact form
    setSelectedTeacherForDetails(null);
    scrollToSection('contact');
    triggerToast(`Siz darsni ${teacher.name} guruhida band qilmoqchisiz! Ariza formasini to'ldiring.`);
  };

  const handleEnrollFromCourse = (course: Course) => {
    setSelectedCourseForForm(course);
    setSelectedTeacherForForm(null); // Clear teacher override to allow natural grid match
    
    scrollToSection('contact');
    triggerToast(`Siz ${course.title} darsini tanladingiz! Bepul sinov darsi uchun arizani to'ldiring.`);
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {introLoading && (
          <Preloader key="preloader" onComplete={() => setIntroLoading(false)} theme={theme} />
        )}
      </AnimatePresence>

      <div className="min-h-screen bg-brand-bg font-sans antialiased text-brand-text select-none">
      
      {/* BACKGROUND DECORATIONS (GLOW ORBS) */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="animate-orb-1 absolute -right-20 -top-20 h-[800px] w-[800px] rounded-full" style={{ backgroundImage: 'radial-gradient(circle, var(--glow-strong) 0%, transparent 70%)' }} />
        <div className="animate-orb-2 absolute -left-40 bottom-10 h-[600px] w-[600px] rounded-full" style={{ backgroundImage: 'radial-gradient(circle, rgba(247, 224, 43, 0.04) 0%, transparent 70%)' }} />
      </div>

      {/* HEADER SECTION */}
      {!introLoading && (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-brand-bg/85 backdrop-blur-md py-4 border-b border-brand-border shadow-[0_10px_30px_rgba(0,0,0,0.4)]' 
            : 'bg-transparent py-6'
        }`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          
          {/* Logo Brand */}
          <span 
            onClick={() => scrollToSection('home')} 
            className="flex items-center gap-2 sm:gap-4 cursor-pointer group select-none"
          >
            <div className="h-14 w-14 sm:h-24 sm:w-24 flex items-center justify-center rounded-xl sm:rounded-2xl bg-brand-card/80 border border-brand-border-bright shadow-[0_4px_20px_rgba(247,224,43,0.15)] group-hover:border-[#f7e02b]/50 group-hover:shadow-[0_8px_30px_rgba(247,224,43,0.3)] transition-all overflow-hidden p-1 sm:p-2 shrink-0">
              <span className="sm:hidden"><OrientLogo className="animate-spin-logo" size={36} /></span>
              <span className="hidden sm:inline"><OrientLogo className="animate-spin-logo" size={72} /></span>
            </div>
            <div className="leading-tight">
              <h1 className="font-display text-sm sm:text-2xl font-black tracking-tight text-white mb-0.5">
                Orient<span className="text-[#f7e02b]">Academy</span>
              </h1>
              <p className="text-[8px] sm:text-xs font-mono tracking-widest text-brand-accent m-0 font-extrabold uppercase">IELTS & CEFR CENTER</p>
            </div>
          </span>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-semibold tracking-wide">
            {[
              { id: 'why', label: 'Farqimiz' },
              { id: 'courses', label: 'Kurslar' },
              { id: 'atmosphere', label: 'Atmosfera' },
              { id: 'teachers', label: 'Ustozlar' },
              { id: 'results', label: 'Natijalar' },
              { id: 'faq', label: 'S&J (FAQ)' },
              { id: 'contact', label: 'Bog\'lanish' },
            ].map(link => (
              <span
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`cursor-pointer transition-colors hover:text-white ${
                  activeSection === link.id ? 'text-brand-accent font-bold' : 'text-brand-muted'
                }`}
              >
                {link.label}
              </span>
            ))}
          </nav>

          {/* Header Action Button */}
          <div className="hidden md:flex items-center gap-4">
            {/* 3-Theme Switcher Button */}
            <button
              onClick={() => setTheme(prev => prev === 'emerald' ? 'dark' : prev === 'dark' ? 'royal' : 'emerald')}
              className="relative h-10 px-3.5 flex items-center justify-center gap-2 rounded-xl bg-brand-card/60 hover:bg-brand-card/90 border border-brand-border text-brand-accent transition-all cursor-pointer shadow-md select-none group"
              title="Mavzuni almashtirish"
            >
              {theme === 'emerald' && (
                <>
                  <Leaf size={14} className="text-emerald-400 animate-pulse" />
                  <span className="text-[10px] font-mono uppercase font-black tracking-wider text-emerald-400">Emerald Mode</span>
                </>
              )}
              {theme === 'dark' && (
                <>
                  <Moon size={14} className="text-amber-400 animate-pulse" />
                  <span className="text-[10px] font-mono uppercase font-black tracking-wider text-amber-300">Dark Mode</span>
                </>
              )}
              {theme === 'royal' && (
                <>
                  <Crown size={14} className="text-amber-500 animate-bounce" />
                  <span className="text-[10px] font-mono uppercase font-black tracking-wider text-amber-400">Royal Elite</span>
                </>
              )}
            </button>

            <a 
              href={`tel:${CONTACT_INFO.phone.replace(/[^0-9+]/g, '')}`} 
              className="flex items-center gap-2 font-mono text-xs font-extrabold text-brand-accent hover:text-brand-accent transition-colors ml-2"
            >
              <Phone size={14} />
              <span>{CONTACT_INFO.phone}</span>
            </a>
            
            <button
              onClick={() => scrollToSection('contact')}
              className="cursor-pointer rounded-xl bg-[#f7e02b] px-4.5 py-2.5 font-sans text-xs font-extrabold text-[#020617] hover:bg-amber-400 hover:shadow-[0_4px_15px_rgba(247,224,43,0.25)] transition-all"
            >
              Bepul dars olish
            </button>
          </div>

          {/* Mobile responsive toggler */}
          <div className="flex items-center gap-2 md:hidden relative z-55 pointer-events-auto">
            {/* Mobile 3-Theme Switcher */}
            <button
              type="button"
              onClick={() => setTheme(prev => prev === 'emerald' ? 'dark' : prev === 'dark' ? 'royal' : 'emerald')}
              className="h-10 w-10 flex items-center justify-center rounded-xl bg-brand-card/75 border border-brand-border text-brand-accent hover:text-white cursor-pointer active:scale-95 transition-all outline-none"
              title="Mavzuni almashtirish"
            >
              {theme === 'emerald' && <Leaf size={16} className="text-emerald-400" />}
              {theme === 'dark' && <Moon size={16} className="text-amber-400" />}
              {theme === 'royal' && <Crown size={16} className="text-amber-500" />}
            </button>

            <a 
              href={`tel:${CONTACT_INFO.phone.replace(/[^0-9+]/g, '')}`} 
              className="h-10 w-10 flex items-center justify-center rounded-xl bg-brand-card/75 border border-brand-border text-brand-accent hover:text-white cursor-pointer active:scale-95 transition-all"
            >
              <Phone size={16} />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(prev => !prev)}
              className="h-10 w-10 flex items-center justify-center rounded-xl bg-brand-card/75 border border-brand-border text-brand-accent hover:text-white cursor-pointer active:scale-95 transition-all outline-none"
            >
              {mobileMenuOpen ? <X size={20} className="text-[#f7e02b]" /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -20, height: 0 }}
              transition={{ type: "spring", stiffness: 120, damping: 16 }}
              className="md:hidden absolute top-full left-0 right-0 bg-brand-bg/98 border-b border-brand-border/1.3 p-6 space-y-4 z-55 overflow-hidden shadow-2xl backdrop-blur-lg pointer-events-auto"
            >
              <div className="flex flex-col gap-4 font-sans text-sm font-semibold text-brand-text text-center">
                {[
                  { id: 'why', label: 'Nima uchun biz?' },
                  { id: 'courses', label: 'Barcha Oliy Kurslarimiz' },
                  { id: 'atmosphere', label: 'Akademiya Muhiti' },
                  { id: 'teachers', label: 'Ekspert Ustozlar' },
                  { id: 'results', label: 'Bitiruvchilar Natijalari' },
                  { id: 'faq', label: 'Ko\'p beriladigan savollar' },
                  { id: 'contact', label: 'Manzil & Bog\'lanish' },
                ].map((link, linkIdx) => (
                  <motion.div
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: linkIdx * 0.04 }}
                    key={link.id}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      scrollToSection(link.id);
                    }}
                    className={`py-2 border-b border-brand-border cursor-pointer ${
                      activeSection === link.id ? 'text-[#f7e02b] font-bold' : 'text-brand-text'
                    }`}
                  >
                    {link.label}
                  </motion.div>
                ))}
              </div>

              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={() => {
                  setMobileMenuOpen(false);
                  scrollToSection('contact');
                }}
                className="w-full cursor-pointer rounded-xl bg-[#f7e02b] py-3.5 font-sans text-sm font-extrabold text-[#020617] mt-2 block"
              >
                🚀 Bepul sinov darsga yozilish
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      )}

      {/* TOAST NOTIFICATION CONTAINER */}
      <div className={`fixed bottom-6 right-6 z-50 flex max-w-sm items-center gap-3.5 rounded-3xl border border-brand-accent bg-brand-bg-sec/95 p-5 shadow-2xl backdrop-blur-md transition-all duration-300 ${
        toast.show ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0 pointer-events-none'
      }`}>
        <div className="h-9 w-9 flex items-center justify-center rounded-full bg-brand-card/60 text-brand-accent flex-shrink-0">
          <CheckCircle2 size={18} />
        </div>
        <p className="font-sans text-xs font-semibold leading-relaxed text-slate-100">
          {toast.msg}
        </p>
      </div>

      {/* HERO SECTION / LANDING */}
      <section id="home" className="relative min-h-screen pt-36 pb-20 px-6 flex flex-col justify-center max-w-7xl mx-auto z-10 overflow-hidden">
        
        {/* Dynamic decorative element */}
        <div className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-brand-card/40 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-brand-accent w-fit mb-6">
          <span className="h-2 w-2 rounded-full bg-[#38bdf8] animate-ping" />
          Toshkentdagi litsenziyalangan eng mashhur o'quv markazi
        </div>

        {/* Hero Headlines */}
        <div className="max-w-4xl space-y-6">
          <h2 className="font-display text-4xl sm:text-6xl md:text-8xl font-black tracking-tight text-white leading-[1.05]">
            IELTS-dan yuqori <br className="hidden sm:inline" />
            ballga qisqa vaqtda <span className="text-[#f7e02b] underline decoration-[#38bdf8] decoration-4 underline-offset-8">erishamiz!</span>
          </h2>
          <p className="font-sans text-brand-text text-base sm:text-lg md:text-xl font-medium leading-relaxed max-w-2xl">
            Cambridge akkreditatsiyasidan o'tgan, IELTS 8.5–9.0 professional o'qituvchilar va 3 ta professional assistent support ustozlar yordamida ishonchli natijaga erishing.
          </p>
        </div>

        {/* Interactive Actions CTA */}
        <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
          <button
            onClick={() => scrollToSection('contact')}
            className="w-full sm:w-auto cursor-pointer rounded-2xl bg-[#f7e02b] px-8 py-4.5 font-sans text-sm font-extrabold tracking-wide text-black hover:bg-amber-400 active:scale-98 hover:shadow-[0_8px_30px_rgba(247,224,43,0.3)] transition-all flex items-center justify-center gap-2"
          >
            <span>🚀 Bepul birinchi sinov darsi</span>
          </button>
          <button
            onClick={() => scrollToSection('courses')}
            className="w-full sm:w-auto cursor-pointer rounded-2xl border border-[rgba(56, 189, 248,0.3)] bg-brand-card/20 px-8 py-4.5 font-sans text-sm font-extrabold tracking-wide text-brand-accent hover:bg-[#38bdf8] hover:text-white hover:border-brand-accent transition-all flex items-center justify-center gap-2"
          >
            <span>O'quv kurslarini ko'rish</span>
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Animated Key Statistics Blocks */}
        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4 border-t border-brand-border pt-10">
          {[
            { value: '1,500+', label: 'Successful Students', desc: '7.0 va undan yuqori olgan o\'quvchilar soni' },
            { value: '8.5', label: 'Average IELTS score', desc: 'Ustozlarimizning o\'rtacha IELTS imtihon ballari' },
            { value: '3 Ta', label: 'Yordamchi Support', desc: 'Har darsdan keyin individual yordamchilar' },
            { value: '10 Yillik', label: 'Metodik Tajriba', desc: 'Samaradorligi isbotlangan unikal tizim' }
          ].map((stat, idx) => (
            <div key={idx} className="space-y-1.5 p-3 rounded-2xl hover:bg-brand-card/10 transition-colors">
              <span className="font-display text-2xl sm:text-4xl font-extrabold text-white tracking-tight flex items-center gap-1.5">
                {stat.value}
                <TrendingUp size={16} className="text-brand-accent" />
              </span>
              <p className="font-sans text-xs font-bold text-[#faf0cc] tracking-wide m-0">{stat.label}</p>
              <p className="text-[10px] text-brand-muted font-medium leading-relaxed m-0">{stat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY US SECTION? (FARQIMIZ) */}
      <section id="why" className="py-24 border-t border-brand-border max-w-7xl mx-auto px-6 z-10 relative">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          
          {/* Header left */}
          <div className="md:col-span-4 space-y-4">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand-accent">Nima uchun biz?</span>
            <h3 className="font-display text-2xl sm:text-5xl font-black tracking-tight text-white leading-tight">
              Boshqa o'quv <br />
              markazlaridan <br />
              <span className="text-[#f7e02b]">tubdan farq qilamiz!</span>
            </h3>
            <p className="font-sans text-xs sm:text-sm text-brand-muted font-medium leading-relaxed">
              Biz shunchaki ingliz tilini o'rgatuvchi darslar o'tmaymiz. Bizda har bir guruhda 1 ta asosiy professional ustoz va darsdan tashqari siz bilan shug'ullanadigan 3 ta yordamchi support mutaxassisi bor.
            </p>
          </div>

          {/* Cards Right */}
          <div className="md:col-span-8 grid grid-cols-2 gap-3 sm:gap-4">
            {[
              { 
                icon: '🎓', 
                title: 'Top IELTS 8.5–9.0 Ustozlar', 
                desc: 'Barcha darslarni IELTS darajasi tasdiqlangan, xalqaro metodik sertifikatlarga (TKT, CELTA) ega mutaxassislar olib borishadi.',
                animate: { y: [0, -8, 0], x: [0, 4, 0] },
                transition: { repeat: Infinity, duration: 4.5, ease: "easeInOut" as const }
              },
              { 
                icon: '👥', 
                title: '3 ta yordamchi Support', 
                desc: 'Dars tugaganidan so\'ng darsxonada sizga biriktirilgan Maftuna, Bekzod va Rayhona siz bilan individual speaking, uy vazifalari va grammatikani mutlaqo bepul tahlil qiladilar.',
                animate: { y: [0, 8, 0], x: [0, -3, 0] },
                transition: { repeat: Infinity, duration: 5.2, ease: "easeInOut" as const }
              },
              { 
                icon: '📈', 
                title: 'Yozma Natija Kafolati', 
                desc: 'Ikkala tomonlama rasmiy kafolat shartnomasi imzolanadi. Agar darslarga to\'liq qatnashib, maqsaddagi ballga yetolmasangiz, maqsadga yetguncha bepul qayta o\'qiysiz.',
                animate: { y: [0, -10, 0] },
                transition: { repeat: Infinity, duration: 4.8, ease: "easeInOut" as const }
              },
              { 
                icon: '🖥️', 
                title: 'Real CD Mock Imtihonlar', 
                desc: 'Kompyuterlashtirilgan haqiqiy imtihon xonasida mock testlar topshirasiz, bu ega haqiqiy test oldidagi barcha hayajonlarni mutlaqo bartaraf etadi.',
                animate: { rotate: [-1, 1, -1], y: [0, 6, 0] },
                transition: { repeat: Infinity, duration: 6.0, ease: "easeInOut" as const }
              },
            ].map((item, idx) => (
              <motion.div 
                key={idx} 
                animate={item.animate}
                transition={item.transition}
                whileHover={{ 
                  scale: 1.05, 
                  borderColor: "rgba(56, 189, 248, 0.75)", 
                  boxShadow: "0 15px 40px rgba(56, 189, 248, 0.18)" 
                }}
                className="rounded-2xl border border-brand-border/60 bg-brand-bg-sec p-4 sm:p-6 shadow-md transition-colors duration-300 flex flex-col gap-2 sm:gap-3 cursor-pointer select-none"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xl sm:text-3xl">{item.icon}</span>
                  <span className="text-[10px] text-amber-400 font-mono font-bold animate-pulse">#0{idx + 1}</span>
                </div>
                <h4 className="font-sans text-xs sm:text-base font-bold text-white tracking-tight leading-snug">{item.title}</h4>
                <p className="text-[10px] sm:text-xs text-brand-muted font-medium leading-relaxed line-clamp-4 sm:line-clamp-none">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* COURSES CATALOGUE */}
      <section id="courses" className="py-24 bg-brand-bg-sec/[0.01] border-y border-brand-border/60">
        <div className="max-w-7xl mx-auto px-6 z-10 relative">
          
          {/* Section title header */}
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand-accent">O'QUV DASTURLARIMIZ</span>
            <h3 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
              3D Orbitda O'quv Dasturlari
            </h3>
            <p className="font-sans text-sm text-brand-muted font-medium leading-relaxed">
              Bizning barcha premium kurslarimiz orbital tsiklda. Kurs ustiga bosib batafsil barcha unikal imtiyozlarni o'rganing.
            </p>
          </div>

          {/* New 3D Orbit presentation wheel */}
          <CoursesOrbitWheel onEnroll={handleEnrollFromCourse} />

        </div>
      </section>

      {/* INTERACTIVE ATMOSPHERE & VIDEO SECTION */}
      <Atmosphere />

      {/* EXPERT TEACHERS SECTION */}
      <section id="teachers" className="py-24 max-w-7xl mx-auto px-6 z-10 relative">
        
        {/* Title row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-3">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand-accent">MUTAXASSISLAR JAMOOASI</span>
            <h3 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-white block">
              Professional <br className="hidden sm:inline" />
              <span className="text-[#f7e02b]">ustozlarimiz</span> tarkibi
            </h3>
            <p className="font-sans text-sm text-brand-muted font-medium max-w-xl">
              Natijalari xalqaro darajada tasdiqlangan va yillik malakaga ega bo'lgan o'qituvchilarimiz sizga to'g'ri strategiya bilan ta'lim beradilar.
            </p>
          </div>
          <div className="font-mono text-center md:text-right border-l md:border-l-0 md:border-r border-brand-accent/20 pl-4 md:pr-4 py-1">
            <p className="text-base font-extrabold text-[#faf2cc]">IELTS 8.0 - 9.0</p>
            <p className="text-[10px] uppercase font-bold text-brand-accent">Bizga rish ko'rsatkichi</p>
          </div>
        </div>

        {/* 1. Main Professional Teachers row */}
        <div className="space-y-4">
          <h4 className="font-display text-lg font-extrabold tracking-tight text-brand-accent flex items-center gap-2">
            <Award className="text-amber-400 animate-pulse" size={18} />
            Asosiy IELTS & General English O'qituvchilari (Marquee)
          </h4>
          
          {/* Panoramic sliding teachers carousel */}
          <TeachersSlider onSelectTeacher={(t) => setSelectedTeacherForDetails(t)} />
        </div>

        {/* 2. visual separation line */}
        <div className="my-14 h-px bg-[linear-gradient(90deg,transparent,rgba(56,189,248,0.2),transparent)]" />

        {/* 3. Support Teachers list */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h4 className="font-display text-lg font-extrabold tracking-tight text-[#f7e02b] flex items-center gap-2">
                <Compass className="text-[#f7e02b] animate-spin-slow" size={18} />
                Yordamchi Support Ustozlar Jamoasi
              </h4>
              <p className="text-xs text-brand-muted font-medium leading-relaxed mt-0.5 max-w-2xl">
                O'quvchilar guruhida har dars davomida individual lug'at so'rash, speaking chat, uy vazifasini mustaqil tahlil qilish va qo'shimcha grammar yordam ko'rsatish uchun mas'ul bo'lgan mutaxassislar (Har 5 soniyada sakrab chiqadi!).
              </p>
            </div>
            
            <span className="font-mono text-[10px] font-bold text-amber-500 bg-amber-500/10 border border-amber-500/20 px-3.5 py-1 rounded-full uppercase tracking-wider block w-fit">
              Har bir darsdan so'ng bepul yordam
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6 pt-3">
            {SUPPORT_TEACHERS.map((teacher, idx) => {
              const isLeaping = leapingSupportIdx === idx;
              return (
                <motion.div 
                  key={teacher.id} 
                  animate={isLeaping ? { y: [0, -35, 10, 0], scaleY: [1, 0.9, 1.15, 0.95, 1] } : { y: 0, scaleY: 1 }}
                  transition={isLeaping ? { duration: 1.1, ease: "easeInOut" } : { duration: 0.3 }}
                  className="transform-gpu"
                >
                  <TeacherCard 
                    teacher={teacher} 
                    onClick={(t) => setSelectedTeacherForDetails(t)} 
                  />
                </motion.div>
              );
            })}
          </div>
        </div>

      </section>

      {/* STUDENT SUCCESS REVIEWS / RESULTS */}
      <section id="results" className="py-24 bg-brand-bg-sec/[0.01] border-t border-brand-border/60">
        <div className="max-w-7xl mx-auto px-6 z-10 relative">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand-accent">O'QUVCHILAR NATIJALARI</span>
            <h3 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-white">
              Tarixiy yuqori <span className="text-[#f7e02b]">IELTS rasm/ballari</span>
            </h3>
            <p className="font-sans text-sm text-brand-muted font-medium leading-relaxed">
              Shunchaki va'da bermaymiz! Haqiqiy bitiruvchilarning real olgan yuqori ballari va rasmiy IELTS sertifikatlari bilan yaqindan tanishing.
            </p>
          </div>

          {/* Full Screen Visual Certificates Marquee */}
          <div className="w-full">
            <div className="p-1.5 rounded-3xl bg-gradient-to-br from-[#38bdf8]/10 via-transparent to-transparent">
              <ResultsSlider />
            </div>
          </div>

          {/* O'quvchilarimiz fikrlari - moved downwards below certificates */}
          <div className="mt-20 space-y-8">
            <div className="flex items-center gap-3">
              <span className="h-3 w-3 rounded-full bg-[#f7e02b] animate-ping" />
              <h4 className="font-display text-xl sm:text-2xl font-black text-white leading-none">
                Muvaffaqiyatli Bitiruvchilar Fikrlari & Yutuqlari
              </h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {REVIEWS.map(review => (
                <div 
                  key={review.id} 
                  className="rounded-3xl border border-[rgba(56, 189, 248,0.12)] bg-brand-bg-sec p-6 shadow-sm hover:border-brand-accent/40 hover:bg-brand-card/15 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Score badge indicator */}
                    <div className="flex items-center justify-between gap-1.5 mb-4">
                      <span className="font-mono text-[9px] sm:text-xs font-bold text-brand-accent bg-brand-card/40 border border-brand-border-light px-3 py-1 rounded-lg w-fit">
                        O'sish: {review.fromScore} → {review.toScore}
                      </span>
                      <span className="text-[#f7e02b] text-xs select-none">★★★★★</span>
                    </div>

                    {/* Body testimonial text */}
                    <p className="text-xs sm:text-sm leading-relaxed text-slate-300 italic font-medium m-0">
                      "{review.text}"
                    </p>
                  </div>

                  {/* Author Block */}
                  <div className="mt-5 flex items-center gap-3 border-t border-brand-border/60 pt-4">
                    <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-brand-card text-brand-accent border border-brand-border-light font-display font-extrabold text-xs shadow-md shrink-0">
                      {review.avatarInitials}
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-sans text-xs sm:text-sm font-extrabold text-white truncate">{review.author}</h4>
                      <p className="text-[9px] sm:text-[10px] text-brand-muted font-bold mt-0.5 leading-tight truncate">
                        {review.year} • {review.destination}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick legal notice for quality stamp */}
          <div className="mt-14 text-center text-xs text-brand-muted font-medium max-w-lg mx-auto leading-relaxed border border-slate-800/80 bg-brand-card/10 rounded-2xl p-4">
            🎓 Barcha IELTS va daraja sertifikatlari haqiqiydir va ofisimizda osib qo'yilgan. Istalgan vaqtda markazimizga kelib shaxsan tekshirishingiz mumkin.
          </div>

        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-24 max-w-5xl mx-auto px-6 z-10 relative">
        
        {/* Title header */}
        <div className="text-center space-y-3 mb-16">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand-accent">KO'P BERILADIGAN SAVOLLAR</span>
          <h3 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            Savol-Javoblar (FAQ)
          </h3>
          <p className="font-sans text-sm text-brand-muted font-medium leading-relaxed max-w-lg mx-auto">
            Kursga yozilishdan oldin o'zingizni to'liq qiziqtirgan barcha ko'p beriladigan savollarga javoblarni oling.
          </p>
        </div>

        {/* Dynamic Interactive Accordion Widget */}
        <InteractiveFaqWidget />

      </section>

      {/* CORE CONTACT / REGISTRATION / MAP AREA */}
      <section id="contact" className="py-24 border-t border-[rgba(56, 189, 248,0.12)] bg-brand-bg-sec/[0.01]">
        <div className="max-w-7xl mx-auto px-6 z-10 relative">
          
          {/* Main Layout Split wrapper */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left side Address + Coordinates + Support handle */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand-accent">RO'YXATDAN O'TISH</span>
                <h3 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight block">
                  Kelajagingiz uchun <br className="hidden sm:inline" />
                  <span className="text-[#f7e02b]">ilk qadamni</span> qo'ying!
                </h3>
                <p className="font-sans text-sm text-brand-muted font-medium leading-relaxed">
                  Har qanday savolingiz bo'lsa yoki qaysi kurs to'g'ri kelishiga tushuna olmayotgan bo'lsangiz, formani to'ldiring. Biz sizga bog'lanib, bepul maslahat beramiz.
                </p>
              </div>

              {/* Icon Links card */}
              <div className="space-y-4 rounded-3xl border border-brand-border/60 bg-brand-bg-sec p-6 shadow-sm">
                
                {/* 1. Phone */}
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-brand-card text-brand-accent border border-brand-border-bright flex-shrink-0 animate-icon-cycle">
                    <Phone size={16} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-brand-muted uppercase tracking-wider block">Aloqa telefoni</p>
                    <a 
                      href={`tel:${CONTACT_INFO.phone.replace(/[^0-9+]/g, '')}`} 
                      className="font-mono text-base font-bold text-white hover:text-brand-accent transition-colors"
                    >
                      {CONTACT_INFO.phone}
                    </a>
                  </div>
                </div>

                {/* 2. Telegram Support */}
                <div className="flex items-start gap-4 border-t border-brand-border-light pt-4">
                  <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-brand-card text-brand-accent border border-brand-border-bright flex-shrink-0 animate-icon-cycle">
                    <Send size={15} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-brand-muted uppercase tracking-wider block">Telegram Support (24/7)</p>
                    <a 
                      href={`https://t.me/${CONTACT_INFO.telegram.replace('@', '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-base font-bold text-brand-accent hover:text-white block transition-colors"
                    >
                      {CONTACT_INFO.telegram}
                    </a>
                  </div>
                </div>

                {/* 3. Instagram page */}
                <div className="flex items-start gap-4 border-t border-brand-border-light pt-4">
                  <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-brand-card text-brand-accent border border-brand-border-bright flex-shrink-0 animate-icon-cycle">
                    <Instagram size={15} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-brand-muted uppercase tracking-wider block">Instagram kanali</p>
                    <a 
                      href={CONTACT_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-base font-bold text-white hover:text-amber-400 block transition-colors"
                    >
                      {CONTACT_INFO.instagram}
                    </a>
                  </div>
                </div>

                {/* 4. Real Address */}
                <div className="flex items-start gap-4 border-t border-brand-border-light pt-4">
                  <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-brand-card text-brand-accent border border-brand-border-bright flex-shrink-0 animate-icon-cycle">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-brand-muted uppercase tracking-wider block">Mo'ljal va manzilimiz</p>
                    <span className="font-sans text-xs text-brand-text/90 font-medium leading-relaxed block mt-0.5">
                      {CONTACT_INFO.address}
                    </span>
                  </div>
                </div>

              </div>

              {/* Map embedded */}
              <MapEmbed />

            </div>

            {/* Right side contact form with status override callbacks */}
            <div className="lg:col-span-7">
              <ContactForm 
                initialCourse={selectedCourseForForm}
                initialTeacher={selectedTeacherForForm}
                onClearInitials={() => {
                  setSelectedCourseForForm(null);
                  setSelectedTeacherForForm(null);
                }}
                onSubmitSuccess={(msg) => triggerToast(msg, 'success')}
              />
            </div>

          </div>

        </div>
      </section>

      {/* FOOTER AREA */}
      <footer className="bg-brand-bg border-t border-brand-border py-14">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Logo brand */}
          <span 
            onClick={() => scrollToSection('home')} 
            className="flex items-center gap-2 sm:gap-4 cursor-pointer group"
          >
            <div className="h-14 w-14 sm:h-24 sm:w-24 flex items-center justify-center rounded-xl sm:rounded-2xl bg-brand-card/80 border border-brand-border-bright shadow-[0_4px_20px_rgba(247,224,43,0.15)] group-hover:border-[#f7e02b]/50 transition-all overflow-hidden p-1 sm:p-2 shrink-0">
              <span className="sm:hidden"><OrientLogo className="animate-spin-logo" size={36} /></span>
              <span className="hidden sm:inline"><OrientLogo className="animate-spin-logo" size={72} /></span>
            </div>
            <div>
              <h1 className="font-display text-sm sm:text-2xl font-black tracking-tight text-white mb-0.5">
                Orient<span className="text-[#f7e02b]">Academy</span>
              </h1>
              <p className="text-[8px] sm:text-xs font-mono tracking-widest text-brand-accent m-0 font-extrabold uppercase">LICENSED ACADEMY</p>
            </div>
          </span>

          {/* Navigation links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-brand-muted font-semibold">
            <span onClick={() => scrollToSection('why')} className="cursor-pointer hover:text-white">Farqlarimiz</span>
            <span onClick={() => scrollToSection('courses')} className="cursor-pointer hover:text-white">Darsliklar</span>
            <span onClick={() => scrollToSection('atmosphere')} className="cursor-pointer hover:text-white">Atmosfera</span>
            <span onClick={() => scrollToSection('teachers')} className="cursor-pointer hover:text-white">Jamoamiz</span>
            <span onClick={() => scrollToSection('results')} className="cursor-pointer hover:text-white">Natijalar</span>
            <span onClick={() => scrollToSection('faq')} className="cursor-pointer hover:text-white">FAQ</span>
            <a href={CONTACT_INFO.yandexMapUrl} target="_blank" rel="noreferrer" className="hover:text-brand-accent">Yandex Maps</a>
          </div>

          {/* Copyrights */}
          <div className="text-center md:text-right text-[11px] text-brand-muted font-medium leading-relaxed">
            <p className="m-0">© 2026 Orient Academy. Barcha huquqlar himoyalangan.</p>
            <p className="m-0 text-slate-700 mt-0.5">Xizmatlar litsenziyalangan. Toshkent shahri.</p>
          </div>

        </div>
      </footer>

      {/* EXTRAS: GLOBAL TEACHER SPECIFICS popup modal */}
      <TeacherModal 
        teacher={selectedTeacherForDetails}
        onClose={() => setSelectedTeacherForDetails(null)}
        onBook={handleBookFromTeacher}
      />

      </div>
    </>
  );
}
