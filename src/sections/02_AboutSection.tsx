import React from 'react';
import {
  Check,
  ArrowRight,
  FlaskConical,
  Lightbulb,
  Monitor,
  Settings,
  Rocket,
} from 'lucide-react';
import { ChapterShell } from '../components/ChapterShell';
import { siteConfig } from '../config/content.config';

/* Floating 3D-style Blue Bullseye + Orange Dart SVG */
const AimTarget3DIcon: React.FC = () => (
  <svg viewBox="0 0 80 80" fill="none" className="h-11 w-11 sm:h-13 sm:w-13 shrink-0 drop-shadow-[0_6px_12px_rgba(2,132,199,0.28)]" aria-hidden="true">
    <defs>
      <radialGradient id="aimOuter" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="55%" stopColor="#0284C7" />
        <stop offset="100%" stopColor="#0369A1" />
      </radialGradient>
      <radialGradient id="aimInner" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#60A5FA" />
        <stop offset="100%" stopColor="#1D4ED8" />
      </radialGradient>
      <linearGradient id="dartOrange" x1="40" y1="10" x2="66" y2="36" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FDBA74" />
        <stop offset="50%" stopColor="#F97316" />
        <stop offset="100%" stopColor="#C2410C" />
      </linearGradient>
    </defs>
    <circle cx="36" cy="44" r="27" fill="url(#aimOuter)" />
    <circle cx="36" cy="44" r="19" fill="#FFFFFF" />
    <circle cx="36" cy="44" r="12.5" fill="url(#aimInner)" />
    <circle cx="36" cy="44" r="6.5" fill="#F8FAFC" />
    <circle cx="36" cy="44" r="3" fill="#0284C7" />
    <path d="M36 44 L59 21" stroke="#334155" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M51 29 L55 15 L63 17 L59 25 Z" fill="url(#dartOrange)" />
    <path d="M51 29 L65 25 L63 17 L55 21 Z" fill="#EA580C" />
    <circle cx="36" cy="44" r="2.2" fill="#0F172A" />
  </svg>
);

/* Floating 3D-style Glowing Purple Eye SVG */
const VisionEye3DIcon: React.FC = () => (
  <svg viewBox="0 0 80 80" fill="none" className="h-11 w-11 sm:h-13 sm:w-13 shrink-0 drop-shadow-[0_6px_12px_rgba(124,58,237,0.28)]" aria-hidden="true">
    <defs>
      <linearGradient id="eyeOuter" x1="10" y1="22" x2="70" y2="58" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#C084FC" />
        <stop offset="50%" stopColor="#7C3AED" />
        <stop offset="100%" stopColor="#5B21B6" />
      </linearGradient>
      <radialGradient id="eyeIris" cx="40%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#A855F7" />
        <stop offset="65%" stopColor="#6D28D9" />
        <stop offset="100%" stopColor="#4C1D95" />
      </radialGradient>
    </defs>
    <path d="M8 40 C18 22, 62 22, 72 40 C62 58, 18 58, 8 40 Z" fill="url(#eyeOuter)" />
    <path d="M14 40 C22 27, 58 27, 66 40 C58 53, 22 53, 14 40 Z" fill="#F5F3FF" />
    <circle cx="40" cy="40" r="12.5" fill="url(#eyeIris)" />
    <circle cx="40" cy="40" r="6" fill="#2E1065" />
    <circle cx="44" cy="35.5" r="3" fill="#FFFFFF" opacity="0.92" />
    <circle cx="36" cy="43.5" r="1.4" fill="#E9D5FF" opacity="0.7" />
  </svg>
);

/* Floating 3D-style Orange Stacked Layers SVG */
const FocusLayers3DIcon: React.FC = () => (
  <svg viewBox="0 0 80 80" fill="none" className="h-11 w-11 sm:h-13 sm:w-13 shrink-0 drop-shadow-[0_6px_12px_rgba(234,88,12,0.28)]" aria-hidden="true">
    <defs>
      <linearGradient id="stackTop" x1="16" y1="14" x2="64" y2="38" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FDE047" />
        <stop offset="50%" stopColor="#FB923C" />
        <stop offset="100%" stopColor="#F97316" />
      </linearGradient>
      <linearGradient id="stackMid" x1="16" y1="30" x2="64" y2="54" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FDBA74" />
        <stop offset="100%" stopColor="#EA580C" />
      </linearGradient>
      <linearGradient id="stackBot" x1="16" y1="46" x2="64" y2="70" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FB923C" />
        <stop offset="100%" stopColor="#C2410C" />
      </linearGradient>
    </defs>
    <path d="M14 52 L40 65 L66 52 L66 56 L40 69 L14 56 Z" fill="#9A3412" />
    <path d="M40 39 L66 52 L40 65 L14 52 Z" fill="url(#stackBot)" />
    <path d="M14 39 L40 52 L66 39 L66 43 L40 56 L14 43 Z" fill="#C2410C" />
    <path d="M40 26 L66 39 L40 52 L14 39 Z" fill="url(#stackMid)" />
    <path d="M14 26 L40 39 L66 26 L66 30 L40 43 L14 30 Z" fill="#EA580C" />
    <path d="M40 13 L66 26 L40 39 L14 26 Z" fill="url(#stackTop)" />
    <path d="M40 16 L58 25 L40 34 L22 25 Z" fill="#FFFFFF" opacity="0.22" />
  </svg>
);

const FOCUS_STAGES = [
  {
    num: '01',
    name: 'Understand',
    sub: 'Concepts & Circuits',
    Icon: Lightbulb,
    cardBg: 'bg-gradient-to-b from-[#EFF6FF] to-[#E0F2FE]/85 border-sky-200/90',
    iconColor: 'text-[#0284C7] drop-shadow-[0_3px_6px_rgba(2,132,199,0.28)]',
    pillBg: 'bg-[#0284C7]',
  },
  {
    num: '02',
    name: 'Design',
    sub: 'CAD & Planning',
    Icon: Monitor,
    cardBg: 'bg-gradient-to-b from-[#F5F3FF] to-[#EDE9FE]/85 border-purple-200/90',
    iconColor: 'text-[#7C3AED] drop-shadow-[0_3px_6px_rgba(124,58,237,0.28)]',
    pillBg: 'bg-[#7C3AED]',
  },
  {
    num: '03',
    name: 'Test',
    sub: 'Build & Debug',
    Icon: Settings,
    cardBg: 'bg-gradient-to-b from-[#ECFDF5] to-[#D1FAE5]/85 border-emerald-200/90',
    iconColor: 'text-[#10B981] drop-shadow-[0_3px_6px_rgba(16,185,129,0.28)]',
    pillBg: 'bg-[#10B981]',
  },
  {
    num: '04',
    name: 'Apply',
    sub: 'Capstone & Solve',
    Icon: Rocket,
    cardBg: 'bg-gradient-to-b from-[#FFF7ED] to-[#FFEDD5]/85 border-orange-200/90',
    iconColor: 'text-[#F97316] drop-shadow-[0_3px_6px_rgba(249,115,22,0.28)]',
    pillBg: 'bg-[#F97316]',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <ChapterShell
      id="about"
      chapterNumber="02"
      theme="light"
      fullBleed={true}
      className="relative flex min-h-[100svh] h-auto overflow-visible w-full flex-col bg-[#FAF6EE] lg:items-center lg:justify-center select-none"
    >
      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-var(--header-h,64px))] h-auto w-full max-w-[1340px] flex-1 flex-col items-center justify-between gap-2.5 sm:gap-3 overflow-visible px-4 pb-8 pt-[calc(var(--header-h,64px)+6px)] sm:px-6 lg:px-10 lg:pr-14 lg:pb-3.5 xl:px-12 xl:pr-16 xl:pb-4">

        {/* Top Header - Preserved Section Branding & Typography */}
        <header className="flex-none text-center max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-0.5">
            <span className="h-[1px] w-6 sm:w-10 bg-gradient-to-r from-transparent to-[#b45309]" />
            <span className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#b45309]">
              {siteConfig.about.eyebrow}
            </span>
            <span className="h-[1px] w-6 sm:w-10 bg-gradient-to-l from-transparent to-[#b45309]" />
          </div>
          <h2 className="font-serif text-xl sm:text-2xl lg:text-[28px] xl:text-[32px] font-bold leading-tight tracking-tight text-[#0F172A]">
            {siteConfig.about.headline}
          </h2>
          <p className="mt-0.5 font-sans text-xs sm:text-[12.5px] text-slate-600 leading-snug">
            {siteConfig.about.subheadline}
          </p>
        </header>

        {/* 2-Column Cards & Visual Showcase Grid */}
        <div className="grid w-full flex-1 lg:max-h-[530px] xl:max-h-[590px] gap-3.5 sm:gap-4 lg:min-h-0 lg:grid-cols-[1.22fr_0.84fr] xl:grid-cols-[1.26fr_0.84fr] lg:gap-5 xl:gap-6 my-auto items-stretch">

          {/* LEFT COLUMN: 3 Stacked Pastel-Gradient Value Cards */}
          <div className="flex flex-col justify-between min-h-0 gap-2 sm:gap-2.5 xl:gap-3">

            {/* Card 1: Our Aim */}
            <article className="flex flex-1 min-w-0 items-center gap-3 sm:gap-3.5 rounded-2xl border border-sky-200/80 border-l-[5px] border-l-[#0EA5E9] bg-gradient-to-r from-[#EFF6FF] via-[#F7FAFF] to-white px-3.5 py-2.5 sm:px-4 sm:py-2.5 xl:py-3 shadow-[0_6px_20px_rgba(14,165,233,0.06)]">
              <AimTarget3DIcon />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] sm:text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#0284C7]">
                    Our Aim
                  </span>
                  <span className="rounded-full bg-[#E0F2FE] border border-sky-200/80 px-2.5 py-0.5 font-mono text-[8px] sm:text-[8.5px] font-bold uppercase tracking-[0.08em] text-[#0369A1] shrink-0">
                    Core Foundation
                  </span>
                </div>

                <h3 className="mt-0.5 font-serif text-[13.5px] sm:text-[14.5px] lg:text-[15px] font-bold text-[#0F172A] leading-snug">
                  Demystifying Technology from Grade 3
                </h3>

                <div className="mt-1 flex flex-col gap-0.5 sm:gap-1">
                  <div className="flex items-start gap-1.5 text-[10px] sm:text-[10.5px] lg:text-[11px] text-slate-700 leading-tight">
                    <span className="mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-[#0284C7] text-white">
                      <Check className="h-2 w-2 stroke-[3]" />
                    </span>
                    <span>
                      <strong className="font-semibold text-[#0F172A]">Tangible Hardware:</strong> Real breadboards, circuits &amp; sensors with zero black boxes.
                    </span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[10px] sm:text-[10.5px] lg:text-[11px] text-slate-700 leading-tight">
                    <span className="mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-[#0284C7] text-white">
                      <Check className="h-2 w-2 stroke-[3]" />
                    </span>
                    <span>
                      <strong className="font-semibold text-[#0F172A]">Intuition Before Code:</strong> Core physics and logic intuition before abstract syntax.
                    </span>
                  </div>
                </div>
              </div>
            </article>

            {/* Card 2: Our Vision */}
            <article className="flex flex-1 min-w-0 items-center gap-3 sm:gap-3.5 rounded-2xl border border-purple-200/80 border-l-[5px] border-l-[#7C3AED] bg-gradient-to-r from-[#F5F3FF] via-[#FAF8FF] to-white px-3.5 py-2.5 sm:px-4 sm:py-2.5 xl:py-3 shadow-[0_6px_20px_rgba(124,58,237,0.06)]">
              <VisionEye3DIcon />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] sm:text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#7C3AED]">
                    Our Vision
                  </span>
                  <span className="rounded-full bg-[#EDE9FE] border border-purple-200/80 px-2.5 py-0.5 font-mono text-[8px] sm:text-[8.5px] font-bold uppercase tracking-[0.08em] text-[#6D28D9] shrink-0">
                    Strategic Impact
                  </span>
                </div>

                <h3 className="mt-0.5 font-serif text-[13.5px] sm:text-[14.5px] lg:text-[15px] font-bold text-[#0F172A] leading-snug">
                  Confident Builders &amp; Real-World Solvers
                </h3>

                <div className="mt-1 flex flex-col gap-0.5 sm:gap-1">
                  <div className="flex items-start gap-1.5 text-[10px] sm:text-[10.5px] lg:text-[11px] text-slate-700 leading-tight">
                    <span className="mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-[#7C3AED] text-white">
                      <Check className="h-2 w-2 stroke-[3]" />
                    </span>
                    <span>
                      <strong className="font-semibold text-[#0F172A]">Creation Over Consumption:</strong> Replacing screen tutorials with physical builds.
                    </span>
                  </div>
                  <div className="flex items-start gap-1.5 text-[10px] sm:text-[10.5px] lg:text-[11px] text-slate-700 leading-tight">
                    <span className="mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-[#7C3AED] text-white">
                      <Check className="h-2 w-2 stroke-[3]" />
                    </span>
                    <span>
                      <strong className="font-semibold text-[#0F172A]">Verifiable Capstones:</strong> Functional prototypes defended before faculty, peers, and parents.
                    </span>
                  </div>
                </div>
              </div>
            </article>

            {/* Card 3: Our Focus */}
            <article className="flex flex-none min-w-0 flex-col justify-center rounded-2xl border border-orange-200/85 border-l-[5px] border-l-[#F97316] bg-gradient-to-r from-[#FFF7ED] via-[#FFFBF5] to-white px-3.5 py-2.5 sm:px-4 sm:py-2.5 xl:py-3 shadow-[0_6px_20px_rgba(249,115,22,0.07)]">
              <div className="flex items-start gap-3 sm:gap-3.5">
                <FocusLayers3DIcon />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] sm:text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#EA580C]">
                      Our Focus
                    </span>
                    <span className="rounded-full bg-[#FFEDD5] border border-orange-200/85 px-2.5 py-0.5 font-mono text-[8px] sm:text-[8.5px] font-bold uppercase tracking-[0.08em] text-[#C2410C] shrink-0">
                      The 4-Stage Cycle
                    </span>
                  </div>

                  <h3 className="mt-0.5 font-serif text-[13.5px] sm:text-[14.5px] lg:text-[15px] font-bold text-[#0F172A] leading-snug">
                    Iterative Hands-on Learning Cycle
                  </h3>
                  <p className="mt-0.5 font-sans text-[10px] sm:text-[10.5px] text-slate-600 leading-snug">
                    A progressive engineering journey moving students from foundational intuition to working physical solutions.
                  </p>
                </div>
              </div>

              {/* 4 Color-Coded Stage Cards */}
              <div className="mt-2 flex items-center gap-1 sm:gap-1.5">
                {FOCUS_STAGES.map((stage, idx) => {
                  const StageIcon = stage.Icon;
                  return (
                    <React.Fragment key={stage.num}>
                      <div
                        className={`flex flex-1 min-w-0 flex-col items-center justify-center rounded-xl border px-1.5 py-1.5 text-center shadow-2xs ${stage.cardBg}`}
                      >
                        <StageIcon className={`h-3.5 w-3.5 sm:h-4 sm:w-4 mb-1 ${stage.iconColor}`} aria-hidden="true" />
                        <span className={`rounded-full px-1.5 py-0.5 font-mono text-[7.5px] sm:text-[8px] font-bold leading-none text-white ${stage.pillBg}`}>
                          {stage.num}
                        </span>
                        <span className="mt-0.5 font-sans text-[9.5px] sm:text-[10.5px] font-bold text-[#0F172A] leading-tight">
                          {stage.name}
                        </span>
                        <span className="font-sans text-[7.5px] sm:text-[8px] text-slate-600 leading-tight truncate max-w-full">
                          {stage.sub}
                        </span>
                      </div>
                      {idx < FOCUS_STAGES.length - 1 && (
                        <ArrowRight
                          className="h-3 w-3 shrink-0 text-[#F97316] hidden sm:block stroke-[2.5]"
                          aria-hidden="true"
                        />
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </article>

          </div>

          {/* RIGHT COLUMN: Curved Photo Card with Sweeping Orange Edge & Anchored Navy Banner */}
          <div className="flex flex-col justify-between gap-2.5 h-full min-h-0">
            {/* Photo Container */}
            <div className="relative aspect-[3/2] lg:aspect-auto lg:flex-1 min-h-[220px] lg:min-h-[340px] w-full">
              {/* Sweeping Orange Curved Backing Layer */}
              <div
                aria-hidden="true"
                className="absolute -left-1.5 -top-1.5 bottom-1.5 right-1.5 rounded-tl-[76px] sm:rounded-tl-[84px] rounded-tr-3xl rounded-b-3xl bg-gradient-to-b from-[#F97316] via-[#FB923C] to-[#EA580C] shadow-md"
              />

              {/* Main Photo Card with Clean Arch Framing */}
              <figure className="relative h-full w-full overflow-hidden rounded-tl-[72px] sm:rounded-tl-[80px] rounded-tr-3xl rounded-b-3xl border-[3px] sm:border-[4px] border-white bg-slate-900 shadow-[0_18px_42px_rgba(15,23,42,0.14)]">
                <img
                  src="/assets/aim_vision_lab_session.webp"
                  alt="Students and a teacher working together in a classroom"
                  className="h-full w-full object-cover object-[center_20%] brightness-[1.03] contrast-[1.03]"
                  loading="eager"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/35 to-transparent" />
              </figure>
            </div>

            {/* Anchored Royal-Navy Caption Banner */}
            <div className="relative z-20 flex-none flex items-center gap-3 rounded-2xl border border-sky-400/25 bg-gradient-to-r from-[#092554] via-[#0D3370] to-[#081F47] px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-[0_12px_28px_rgba(7,25,61,0.38)]">
              <div
                aria-hidden="true"
                className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B2D66] border border-amber-400/35 text-[#FBBF24] shadow-[0_0_16px_rgba(251,191,36,0.28)]"
              >
                <FlaskConical className="h-4 w-4 sm:h-5 sm:w-5 stroke-[2]" />
              </div>

              <div className="min-w-0">
                <span className="block font-mono text-[8.5px] sm:text-[9px] font-bold uppercase tracking-[0.16em] text-[#FBBF24]">
                  Active School Lab Session
                </span>
                <h4 className="font-serif text-[13.5px] sm:text-[15px] lg:text-[16px] font-bold text-white leading-tight">
                  Physical Computing in Practice
                </h4>
                <p className="mt-0.5 font-sans text-[10px] sm:text-[10.5px] text-slate-200 leading-snug">
                  Students wiring real circuits, calibrating sensors, and building functional solutions.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </ChapterShell>
  );
};

export default AboutSection;
