import React, { useRef, useEffect } from 'react';
import { siteConfig } from '../config/content.config';
import { ChapterShell } from '../components/ChapterShell';
import { Check, School, Settings, ShieldCheck, CheckCircle2, RefreshCw, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const RequirementsSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lCol = leftColRef.current;
    const rCol = rightColRef.current;
    if (!lCol || !rCol) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    // Failsafe: force visibility
    const failsafe = setTimeout(() => {
      lCol.style.opacity = '1';
      lCol.style.transform = 'none';
      rCol.style.opacity = '1';
      rCol.style.transform = 'none';
    }, 2500);

    if (prefersReducedMotion || isMobile || !document.documentElement.classList.contains('js-motion')) {
      lCol.style.opacity = '1';
      lCol.style.transform = 'none';
      rCol.style.opacity = '1';
      rCol.style.transform = 'none';
      return () => clearTimeout(failsafe);
    }

    const ctx = gsap.context(() => {
      // Left column slides in from left
      gsap.fromTo(
        lCol,
        { x: -30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: lCol,
            start: 'top 85%',
            once: true,
          },
        }
      );

      // Right column slides in from right
      gsap.fromTo(
        rCol,
        { x: 30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: rCol,
            start: 'top 85%',
            once: true,
          },
        }
      );
    });

    return () => {
      clearTimeout(failsafe);
      ctx.revert();
    };
  }, []);

  const handleScrollToNext = () => {
    window.dispatchEvent(new CustomEvent('go-to-slide', { detail: 13 }));
  };

  const schoolRequirements = [
    {
      title: 'Dedicated Lab Space',
      detail: 'Min 600 sq ft, bright and ventilated dedicated room.',
    },
    {
      title: 'Student Workstations',
      detail: 'Computers or laptops for coding and 3D design.',
    },
    {
      title: 'Workbenches & Power',
      detail: 'Lab tables with safe, multi-point power outlets.',
    },
    {
      title: 'Timetable Scheduling',
      detail: 'One 40–60 min period per week per batch (~40 students).',
    },
    {
      title: 'Internet Access',
      detail: 'Standard school Wi-Fi or LAN connection.',
    },
  ];

  const medhaarcDeliverables = [
    {
      title: 'Turnkey Curriculum',
      detail: 'Grade 3–12 syllabus, reviewed and updated annually.',
    },
    {
      title: 'Hardware & Kits',
      detail: 'Robotics kits, microcontrollers, sensors, motors & spares.',
    },
    {
      title: 'Expert Mentors',
      detail: 'MedhaArc mentors lead 100% of student sessions.',
    },
    {
      title: 'Teacher AI Workshops',
      detail: '4–5 practical sessions on AI productivity & smart notes.',
    },
    {
      title: 'Maintenance & Spares',
      detail: 'Prompt part replacements and consumable replenishment.',
    },
  ];

  return (
    <ChapterShell
      id="requirements"
      chapterNumber="13"
      theme="light"
      fullBleed={true}
      className="relative w-full min-h-[100svh] h-auto overflow-visible select-none bg-[#FAF8F5]"
    >
      {/* Centered Main Viewport Container */}
      <div
        ref={containerRef}
        className="relative w-full h-auto min-h-[calc(100svh-var(--header-h,64px))] flex-1 flex flex-col justify-between items-center pt-[calc(var(--header-h,64px)+4px)] pb-5 lg:pb-3.5 px-3 sm:px-6 lg:px-8 lg:pr-16 xl:px-10 xl:pr-16 box-border select-none z-10 max-w-[1380px] mx-auto overflow-visible"
      >
        {/* Eyebrow & Grand Headline */}
        <div className="flex-none max-w-4xl mx-auto text-center flex flex-col items-center mb-1">
          <div className="editorial-reveal flex items-center justify-center gap-2 mb-0.5">
            <span className="h-[1.5px] w-6 sm:w-10 bg-gradient-to-r from-transparent to-[#b45309]" />
            <span className="font-mono text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.24em] text-[#b45309] font-bold">
              {siteConfig.requirements.eyebrow}
            </span>
            <span className="h-[1.5px] w-6 sm:w-10 bg-gradient-to-l from-transparent to-[#b45309]" />
          </div>

          <h2 className="editorial-reveal font-serif text-xl sm:text-2xl lg:text-[28px] xl:text-[32px] font-bold leading-tight tracking-tight text-[#0F172A] text-center mb-0.5">
            {siteConfig.requirements.headline}
          </h2>

          <p className="editorial-reveal font-sans text-xs sm:text-[12.5px] lg:text-[13px] text-[#475569] leading-snug max-w-2xl text-center font-normal">
            Clear division of responsibilities &mdash; turnkey operations with zero prep load on school teachers.
          </p>
        </div>

        {/* Two Balanced Architectural Cards: School Provides vs MedhaArc Labs Delivers */}
        <div className="editorial-reveal grid grid-cols-1 md:grid-cols-2 gap-3.5 lg:gap-5 items-stretch w-full max-w-[1360px] mx-auto flex-1 min-h-0 my-1">
          {/* Card 1: School provides */}
          <div
            ref={leftColRef}
            className="bg-gradient-to-b from-[#EFF6FF]/65 via-white to-white rounded-2xl shadow-[0_10px_30px_rgba(2,132,199,0.08)] border border-sky-200/90 border-l-[5px] border-l-[#0284C7] overflow-hidden flex flex-col justify-between transition-all hover:shadow-[0_16px_36px_rgba(2,132,199,0.12)]"
          >
            {/* Top Header Bar */}
            <div className="relative bg-gradient-to-r from-[#E0F2FE] via-[#F0F9FF] to-white px-4 py-2 sm:px-4.5 flex items-center justify-between border-b border-sky-200/70 flex-none">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="w-8 h-8 rounded-xl bg-[#0284C7] text-white shadow-xs flex items-center justify-center shrink-0">
                  <School className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-mono text-[8.5px] sm:text-[9px] uppercase tracking-wider text-[#0284C7] font-extrabold block leading-none mb-0.5">
                    FACILITY &amp; ACCESS
                  </span>
                  <h3 className="font-serif text-sm sm:text-base lg:text-[17px] font-bold text-[#0F172A] tracking-tight leading-tight">
                    {siteConfig.requirements.columns[0].title}
                  </h3>
                </div>
              </div>
              <span className="inline-flex px-2.5 py-0.5 rounded-full bg-[#0284C7] text-white font-sans text-[9px] font-bold uppercase tracking-wider shadow-2xs">
                School Space
              </span>
            </div>

            {/* List Items - Evenly Distributed to Fill Card Height */}
            <div className="p-2.5 sm:p-3 lg:p-3.5 flex-1 flex flex-col justify-evenly min-h-0">
              <ul className="flex-1 flex flex-col justify-evenly gap-1.5 sm:gap-2">
                {schoolRequirements.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 pb-1 border-b border-slate-100 last:border-b-0 last:pb-0"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#0284C7] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-sans text-[12px] sm:text-[12.5px] font-bold text-[#0F172A] leading-tight">
                        {item.title}
                      </h4>
                      <p className="font-sans text-[11px] sm:text-[11.5px] text-slate-600 leading-snug mt-0.5 font-normal">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* School Commitment Footer */}
            <div className="bg-[#EFF6FF]/90 border-t border-sky-200/70 px-4 py-1.5 flex items-center justify-between text-[9px] sm:text-[9.5px] font-sans text-[#0369A1] flex-none">
              <span className="font-extrabold uppercase tracking-wider">School Responsibility</span>
              <span className="font-semibold text-slate-600">Space Ready by Term Start</span>
            </div>
          </div>

          {/* Card 2: MedhaArc Labs delivers */}
          <div
            ref={rightColRef}
            className="bg-gradient-to-b from-[#FFF7ED]/70 via-white to-white rounded-2xl shadow-[0_10px_30px_rgba(249,115,22,0.08)] border border-orange-200/90 border-l-[5px] border-l-[#F97316] overflow-hidden flex flex-col justify-between transition-all hover:shadow-[0_16px_36px_rgba(249,115,22,0.12)]"
          >
            {/* Top Header Bar */}
            <div className="relative bg-gradient-to-r from-[#FFEDD5] via-[#FFF7ED] to-white px-4 py-2 sm:px-4.5 flex items-center justify-between border-b border-orange-200/70 flex-none">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="w-8 h-8 rounded-xl bg-[#F97316] text-white shadow-xs flex items-center justify-center shrink-0">
                  <Settings className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-mono text-[8.5px] sm:text-[9px] uppercase tracking-wider text-[#EA580C] font-extrabold block leading-none mb-0.5">
                    FULL TURNKEY EXECUTION
                  </span>
                  <h3 className="font-serif text-sm sm:text-base lg:text-[17px] text-[#0F172A] tracking-tight leading-tight">
                    <span className="font-normal">MedhaArc Labs </span>
                    <span className="font-bold text-[#EA580C]">delivers</span>
                  </h3>
                </div>
              </div>
              <span className="inline-flex px-2.5 py-0.5 rounded-full bg-[#F97316] text-white font-sans text-[9px] font-bold uppercase tracking-wider shadow-2xs">
                100% Turnkey
              </span>
            </div>

            {/* List Items - Evenly Distributed to Fill Card Height */}
            <div className="p-2.5 sm:p-3 lg:p-3.5 flex-1 flex flex-col justify-evenly min-h-0">
              <ul className="flex-1 flex flex-col justify-evenly gap-1.5 sm:gap-2">
                {medhaarcDeliverables.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 pb-1 border-b border-slate-100 last:border-b-0 last:pb-0"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#F97316] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-sans text-[12px] sm:text-[12.5px] font-bold text-[#0F172A] leading-tight">
                        {item.title}
                      </h4>
                      <p className="font-sans text-[11px] sm:text-[11.5px] text-slate-600 leading-snug mt-0.5 font-normal">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* MedhaArc Guarantee Footer */}
            <div className="bg-[#FFF7ED]/90 border-t border-orange-200/70 px-4 py-1.5 flex items-center justify-between text-[9px] sm:text-[9.5px] font-sans text-[#C2410C] flex-none">
              <span className="font-extrabold uppercase tracking-wider">MedhaArc Commitment</span>
              <span className="font-semibold text-slate-600">Hardware, Mentors &amp; Syllabus 100% Managed</span>
            </div>
          </div>
        </div>

        {/* Royal-Navy Highlight Boundary & SLA Banner */}
        <div className="editorial-reveal w-full max-w-[1360px] mx-auto self-stretch flex-none rounded-2xl border border-sky-400/20 bg-gradient-to-r from-[#092554] via-[#0D3370] to-[#081F47] px-4 py-2 sm:px-5 shadow-[0_12px_28px_rgba(8,31,71,0.22)] my-1">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="shrink-0 flex h-8 w-8 items-center justify-center rounded-xl bg-[#0B2D66] border border-amber-400/35 text-[#FBBF24]">
              <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="w-px h-6 bg-white/15 shrink-0" />
            <h3 className="font-serif text-xs sm:text-[13.5px] lg:text-[14.5px] font-bold text-white leading-snug">
              <span className="text-[#FFCA64]">Zero Teacher Burden:</span> MedhaArc mentors run 100% of the practical curriculum inside your school.
            </h3>
          </div>
        </div>

        {/* Operational Guarantees Bottom Strip */}
        <div className="editorial-reveal w-full max-w-[1360px] mx-auto self-stretch flex-none pt-1.5 pb-0.5 border-t border-slate-200/80">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-1.5 text-xs">
            <div className="flex items-center gap-2.5 shrink-0">
              <div className="flex flex-col font-mono text-[8.5px] sm:text-[9px] tracking-[0.2em] uppercase font-black text-[#0F172A] leading-tight">
                <span>PARTNERSHIP</span>
                <span>STANDARDS</span>
              </div>
              <div className="hidden sm:block w-[1.5px] h-4 bg-slate-300" />
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:gap-5 lg:gap-7 font-sans text-[10.5px] sm:text-[11px] text-[#1E293B] font-semibold">
              <div className="flex items-center gap-1.5">
                <div className="w-5 h-5 rounded-md bg-[#EFF6FF] border border-sky-200 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-3 h-3 text-[#0284C7]" />
                </div>
                <span>Zero Preparation Required for School Faculty</span>
              </div>

              <div className="flex items-center gap-1.5">
                <div className="w-5 h-5 rounded-md bg-[#FFF7ED] border border-orange-200 flex items-center justify-center shrink-0">
                  <RefreshCw className="w-3 h-3 text-[#F97316]" />
                </div>
                <span>Continuous Component Servicing &amp; Replenishment</span>
              </div>

              <div className="flex items-center gap-1.5">
                <div className="w-5 h-5 rounded-md bg-[#ECFDF5] border border-emerald-200 flex items-center justify-center shrink-0">
                  <Sparkles className="w-3 h-3 text-[#10B981]" />
                </div>
                <span>Turnkey Lab Operations with Verified Protocols</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Trailing Navigation CTA */}
        <div className="editorial-reveal flex-none pt-1 pb-1 flex items-center justify-center">
          <button
            type="button"
            onClick={handleScrollToNext}
            className="group flex items-center justify-center text-center focus:outline-none cursor-pointer"
          >
            <span className="font-sans font-bold text-[8.5px] sm:text-[9px] uppercase tracking-[0.2em] text-[#64748B] group-hover:text-[#c8a45d] transition-colors">
              Explore partnership investment packages →
            </span>
          </button>
        </div>
      </div>
    </ChapterShell>
  );
};

export default RequirementsSection;
