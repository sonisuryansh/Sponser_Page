import React, { useRef } from 'react';
import { siteConfig } from '../config/content.config';
import { ChapterShell } from '../components/ChapterShell';
import {
  Wrench,
  BookOpen,
  Presentation,
  Layers,
  Lightbulb,
  Rocket,
  BarChart3,
  Sigma,
  ShieldCheck,
  Check,
  Sparkles,
} from 'lucide-react';

interface ApproachCardData {
  tag: string;
  tagColor: string;
  title: string;
  description: string;
  bullets: string[];
  chips: string[];
  icon: React.ReactNode;
  iconCircleBg: string;
  cardClass: string;
  checkBg: string;
}

const APPROACH_CARDS: ApproachCardData[] = [
  {
    tag: 'HANDS-ON HARDWARE',
    tagColor: 'bg-[#E0F2FE] text-[#0369A1] border-sky-200',
    title: 'Build real projects',
    description: 'Every term ends with something students engineered and verified on physical hardware.',
    bullets: [
      'Tangible breadboard circuits & sensor wiring',
      'Bare-metal firmware flashing & live debugging',
      'Zero simulation-only black boxes or passive kits',
    ],
    chips: ['PROTOTYPE', 'TEST', 'DEPLOY'],
    icon: <Wrench className="w-4 h-4 text-white" />,
    iconCircleBg: 'bg-[#0284C7]',
    cardClass: 'border-sky-200/85 border-t-[4px] border-t-[#0EA5E9] bg-gradient-to-b from-[#EFF6FF] via-[#F7FAFF] to-white',
    checkBg: 'bg-[#0284C7]',
  },
  {
    tag: 'SPIRAL PROGRESSION',
    tagColor: 'bg-[#FFEDD5] text-[#C2410C] border-orange-200',
    title: 'A curriculum that keeps up',
    description: 'The curriculum builds year-on-year and is reviewed annually as technology evolves.',
    bullets: [
      'Structured concept escalation from Grade 3 to 12',
      'Annual review matching modern AI & aerial tech',
      'Applied mathematics & computational reasoning',
    ],
    chips: ['FOUNDATION', 'SYSTEMS', 'CAPSTONE'],
    icon: <BookOpen className="w-4 h-4 text-white" />,
    iconCircleBg: 'bg-[#F97316]',
    cardClass: 'border-orange-200/85 border-t-[4px] border-t-[#F97316] bg-gradient-to-b from-[#FFF7ED] via-[#FFFBF5] to-white',
    checkBg: 'bg-[#F97316]',
  },
  {
    tag: 'PORTFOLIO DEFENSE',
    tagColor: 'bg-[#D1FAE5] text-[#047857] border-emerald-200',
    title: 'Show what you built',
    description: 'From Grade 9, students defend their working prototypes to peers, faculty, and parents.',
    bullets: [
      'Annual STEM exhibition showcase readiness',
      'Live prototype demonstrations & peer defense',
      'Documented digital engineering portfolio archive',
    ],
    chips: ['EXHIBIT', 'DEFEND', 'PUBLISH'],
    icon: <Presentation className="w-4 h-4 text-white" />,
    iconCircleBg: 'bg-[#10B981]',
    cardClass: 'border-emerald-200/85 border-t-[4px] border-t-[#10B981] bg-gradient-to-b from-[#ECFDF5] via-[#F5FEF9] to-white',
    checkBg: 'bg-[#10B981]',
  },
];

const PRINCIPLES = [
  {
    title: 'Connected learning across four domains',
    icon: <Layers className="w-4 h-4 text-[#0284C7]" />,
    bg: 'bg-[#EFF6FF] border-sky-200/80',
  },
  {
    title: 'Concepts before complexity',
    icon: <Lightbulb className="w-4 h-4 text-[#10B981]" />,
    bg: 'bg-[#ECFDF5] border-emerald-200/80',
  },
  {
    title: 'Practical-first learning',
    icon: <Rocket className="w-4 h-4 text-[#F97316]" />,
    bg: 'bg-[#FFF7ED] border-orange-200/80',
  },
  {
    title: 'Grade-wise progression',
    icon: <BarChart3 className="w-4 h-4 text-[#7C3AED]" />,
    bg: 'bg-[#F5F3FF] border-purple-200/80',
  },
  {
    title: 'Mathematical foundations in real apps',
    icon: <Sigma className="w-4 h-4 text-[#1D63FF]" />,
    bg: 'bg-[#EEF4FF] border-blue-200/80',
  },
  {
    title: 'Responsible innovation',
    icon: <ShieldCheck className="w-4 h-4 text-[#059669]" />,
    bg: 'bg-[#ECFDF5] border-emerald-200/80',
  },
];

export const LearningApproachSection: React.FC = () => {
  const contentRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  return (
    <ChapterShell
      id="approach"
      chapterNumber="05"
      theme="light"
      fullBleed={true}
      className="relative w-full min-h-[100svh] h-auto overflow-visible bg-[#FAF6EE] select-none"
    >
      {/* Main Viewport Container */}
      <div className="relative w-full h-auto min-h-[calc(100svh-var(--header-h,64px))] flex-1 flex flex-col justify-between items-center pt-[calc(var(--header-h,64px)+0px)] pb-4 sm:pb-5 lg:pb-3 px-3 sm:px-5 lg:px-8 lg:pr-14 xl:px-10 xl:pr-14 box-border select-none z-10 max-w-[1440px] mx-auto overflow-visible">
        
        {/* Main Inset White Panel */}
        <div className="relative w-full h-auto flex-1 lg:my-auto bg-[#FFFFFD] shadow-[0_16px_50px_rgba(0,0,0,0.05)] border border-black/8 rounded-2xl sm:rounded-3xl flex flex-col lg:flex-row items-stretch overflow-visible box-border">
          
          {/* Left Content Area */}
          <div
            ref={contentRef}
            className="flex-1 min-w-0 flex flex-col justify-between p-3 sm:p-4 lg:p-3.5 gap-1.5"
          >
            {/* Header Area */}
            <div className="flex flex-col items-center text-center">
              {/* Eyebrow with gold accent lines */}
              <div className="editorial-reveal flex items-center justify-center gap-2 mb-0.5">
                <span className="w-6 h-[1.5px] bg-[#b45309]/50" />
                <span className="font-mono text-[10.5px] sm:text-[11.5px] font-bold uppercase tracking-[0.24em] text-[#b45309]">
                  {siteConfig.approach.eyebrow}
                </span>
                <span className="w-6 h-[1.5px] bg-[#b45309]/50" />
              </div>

              {/* Main Headline */}
              <h2
                ref={headlineRef}
                className="editorial-reveal font-serif text-xl sm:text-2xl lg:text-[26px] xl:text-[30px] font-bold text-[#0F172A] tracking-tight leading-tight mb-0.5 text-center"
              >
                {siteConfig.approach.headline}
              </h2>

              {/* Glowing Warm Gold Underline Curve */}
              <div className="editorial-reveal w-36 sm:w-44 mx-auto -mt-0.5 mb-1">
                <svg viewBox="0 0 240 12" fill="none" className="w-full text-[#F59E0B]">
                  <path
                    d="M2 9C70 2 170 2 238 8"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

            </div>

            {/* ─── 3 Pastel-Tinted Pedagogical Cards ─── */}
            <div className="editorial-reveal grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 lg:gap-3.5 my-auto flex-1 min-h-0 items-stretch">
              {APPROACH_CARDS.map((card) => (
                <article
                  key={card.title}
                  className={`h-full flex flex-col justify-between p-3 sm:p-3.5 lg:p-4 rounded-2xl border shadow-[0_6px_20px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${card.cardClass}`}
                >
                  <div>
                    {/* Top Row: Pill Tag + Circular Colored Icon Badge */}
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className={`font-sans text-[8px] sm:text-[8.5px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full border ${card.tagColor}`}>
                        {card.tag}
                      </span>
                      <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0 shadow-xs ${card.iconCircleBg}`}>
                        {card.icon}
                      </div>
                    </div>

                    {/* Card Title */}
                    <h3 className="font-serif text-[14.5px] sm:text-[15.5px] lg:text-[16.5px] font-bold text-[#0F172A] leading-tight mb-1">
                      {card.title}
                    </h3>

                    {/* Description */}
                    <p className="font-sans text-[10.5px] sm:text-[11px] text-[#334155] leading-snug">
                      {card.description}
                    </p>
                  </div>

                  {/* Bullets with compact check circles */}
                  <div className="pt-2 my-2 border-t border-slate-200/70 flex flex-col gap-1.5">
                    {card.bullets.map((b, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-1.5 text-[10px] sm:text-[10.5px] text-slate-700 leading-tight">
                        <span className={`mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full text-white ${card.checkBg}`}>
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </span>
                        <span className="font-sans font-medium">{b}</span>
                      </div>
                    ))}
                  </div>

                  {/* Stage Chips */}
                  <div className="pt-1.5 border-t border-slate-200/70 flex items-center gap-1 flex-wrap">
                    {card.chips.map((chip, cIdx) => (
                      <span
                        key={cIdx}
                        className="font-mono text-[7.5px] sm:text-[8px] px-2 py-0.5 rounded-full bg-white text-slate-600 font-semibold border border-slate-200/80 shadow-2xs"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            {/* ─── Bottom Section: "OUR APPROACH" & 6 Core Principles ─── */}
            <div className="editorial-reveal pt-1.5 border-t border-black/8 mt-0.5">
              {/* Eyebrow with gold accent dashes */}
              <div className="flex items-center justify-center gap-2 mb-1.5">
                <span className="w-5 h-px bg-[#c8a45d]/60" />
                <span className="font-mono text-[10px] sm:text-[10.5px] uppercase tracking-[0.25em] font-bold text-[#B45309]">
                  Our Approach
                </span>
                <span className="w-5 h-px bg-[#c8a45d]/60" />
              </div>

              {/* 6 Core Learning Principles */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                {PRINCIPLES.map((pr) => (
                  <div
                    key={pr.title}
                    className={`flex flex-col items-center text-center p-2 rounded-xl border shadow-2xs hover:-translate-y-0.5 transition-transform ${pr.bg}`}
                  >
                    <div className="w-7 h-7 rounded-lg bg-white border border-slate-200/70 flex items-center justify-center mb-1 shadow-2xs shrink-0">
                      {pr.icon}
                    </div>
                    <span className="font-sans text-[10px] sm:text-[11px] font-semibold text-[#0F172A] leading-tight">
                      {pr.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* ─── Right Image Frame (Curved Orange Arch + Royal-Navy Caption Banner, visible on mobile too) ─── */}
          <div className="flex w-full lg:w-[370px] xl:w-[440px] 2xl:w-[470px] shrink-0 relative bg-black/[0.02] flex-col justify-center p-3 sm:p-4 lg:p-3 xl:p-4 lg:pr-6">
            <div className="relative flex flex-col justify-between gap-2.5 lg:h-full max-h-[580px] my-auto">
              {/* Photo + Curved Orange Frame */}
              <div className="relative aspect-[16/10] lg:aspect-auto lg:flex-1 min-h-[210px] lg:min-h-[280px] w-full">
                <div
                  aria-hidden="true"
                  className="absolute -left-1.5 -top-1.5 bottom-1.5 right-1.5 rounded-tl-[76px] sm:rounded-tl-[84px] rounded-tr-2xl rounded-b-2xl bg-gradient-to-b from-[#F97316] via-[#FB923C] to-[#EA580C] shadow-md"
                />
                <figure className="relative h-full w-full overflow-hidden rounded-tl-[72px] sm:rounded-tl-[80px] rounded-tr-2xl rounded-b-2xl border-[3px] border-white bg-slate-900 shadow-[0_14px_34px_rgba(15,23,42,0.14)] group">
                  <img
                    src="/assets/instructor_guided_learning.webp"
                    alt="Instructor guiding students through practical engineering and technology learning"
                    className="h-full w-full object-cover object-[42%_18%] filter saturate-[0.96] contrast-[1.03] group-hover:scale-104 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
                </figure>
              </div>

              {/* Anchored Royal-Navy Mentorship Caption Card */}
              <div className="relative z-20 flex items-center gap-3 rounded-2xl border border-sky-400/25 bg-gradient-to-r from-[#092554] via-[#0D3370] to-[#081F47] px-3.5 py-2.5 shadow-[0_12px_28px_rgba(7,25,61,0.38)]">
                <div className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl bg-[#0B2D66] border border-amber-400/35 text-[#FBBF24]">
                  <Sparkles className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <div className="min-w-0">
                  <span className="block font-sans text-[8px] sm:text-[8.5px] font-bold uppercase tracking-[0.16em] text-[#FBBF24]">
                    Guided Lab Mentorship
                  </span>
                  <h4 className="font-sans text-[13px] sm:text-[13.5px] font-bold text-white leading-tight">
                    From Concept to Hardware
                  </h4>
                  <p className="mt-0.5 font-sans text-[10px] text-slate-200 leading-snug">
                    Hands-on prototyping mentored every week inside your school.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </ChapterShell>
  );
};

export default LearningApproachSection;
