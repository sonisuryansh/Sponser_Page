import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import { ChapterShell } from '../components/ChapterShell';
import { siteConfig } from '../config/content.config';

/* 5 Custom Floating 3D-Style Value Illustrations */
const HandsOn3DIcon: React.FC = () => (
  <svg viewBox="0 0 80 80" fill="none" className="h-12 w-12 sm:h-14 sm:w-14 shrink-0 drop-shadow-[0_6px_14px_rgba(234,88,12,0.24)]" aria-hidden="true">
    <defs>
      <linearGradient id="armOrange" x1="18" y1="14" x2="62" y2="62" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FDBA74" />
        <stop offset="50%" stopColor="#F97316" />
        <stop offset="100%" stopColor="#C2410C" />
      </linearGradient>
      <linearGradient id="armBase" x1="16" y1="58" x2="64" y2="68" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="100%" stopColor="#0284C7" />
      </linearGradient>
    </defs>
    <rect x="18" y="58" width="44" height="10" rx="5" fill="url(#armBase)" />
    <rect x="28" y="51" width="24" height="9" rx="3" fill="#0369A1" />
    <path d="M36 52 L24 34 L46 20" stroke="url(#armOrange)" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="36" cy="51" r="6" fill="#FB923C" stroke="#FFFFFF" strokeWidth="2" />
    <circle cx="24" cy="34" r="6.5" fill="#F97316" stroke="#FFFFFF" strokeWidth="2" />
    <circle cx="46" cy="20" r="5.5" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2" />
    <path d="M51 17 L61 12 M51 23 L61 27" stroke="#0284C7" strokeWidth="3.2" strokeLinecap="round" />
  </svg>
);

const ProblemSolving3DIcon: React.FC = () => (
  <svg viewBox="0 0 80 80" fill="none" className="h-12 w-12 sm:h-14 sm:w-14 shrink-0 drop-shadow-[0_6px_14px_rgba(2,132,199,0.24)]" aria-hidden="true">
    <defs>
      <linearGradient id="cubeTop" x1="20" y1="12" x2="60" y2="38" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#7DD3FC" />
        <stop offset="100%" stopColor="#0284C7" />
      </linearGradient>
      <linearGradient id="cubeLeft" x1="16" y1="26" x2="40" y2="68" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#38BDF8" />
        <stop offset="100%" stopColor="#0369A1" />
      </linearGradient>
      <linearGradient id="cubeRight" x1="40" y1="26" x2="64" y2="68" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FDBA74" />
        <stop offset="100%" stopColor="#EA580C" />
      </linearGradient>
    </defs>
    <path d="M40 13 L64 26 L40 39 L16 26 Z" fill="url(#cubeTop)" />
    <path d="M16 26 L40 39 L40 66 L16 53 Z" fill="url(#cubeLeft)" />
    <path d="M40 39 L64 26 L64 53 L40 66 Z" fill="url(#cubeRight)" />
    <circle cx="40" cy="26" r="4.5" fill="#FFFFFF" opacity="0.85" />
    <path d="M25 41 L32 45 M48 45 L56 41" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />
  </svg>
);

const Creativity3DIcon: React.FC = () => (
  <svg viewBox="0 0 80 80" fill="none" className="h-11 w-11 sm:h-12 sm:w-12 shrink-0 drop-shadow-[0_6px_12px_rgba(147,51,234,0.24)]" aria-hidden="true">
    <defs>
      <radialGradient id="bulbGlow" cx="42%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#FDE047" />
        <stop offset="55%" stopColor="#A855F7" />
        <stop offset="100%" stopColor="#6D28D9" />
      </radialGradient>
    </defs>
    <path d="M40 10 V15 M20 18 L24 22 M60 18 L56 22 M13 36 H18 M62 36 H67" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
    <path d="M40 19 C28 19 22 28 22 37 C22 44 27 49 30 54 H50 C53 49 58 44 58 37 C58 28 52 19 40 19 Z" fill="url(#bulbGlow)" />
    <rect x="31" y="55" width="18" height="5" rx="2.5" fill="#7C3AED" />
    <rect x="33" y="61" width="14" height="5" rx="2.5" fill="#5B21B6" />
    <path d="M35 37 L40 42 L46 33" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Responsible3DIcon: React.FC = () => (
  <svg viewBox="0 0 80 80" fill="none" className="h-11 w-11 sm:h-12 sm:w-12 shrink-0 drop-shadow-[0_6px_12px_rgba(16,185,129,0.24)]" aria-hidden="true">
    <defs>
      <linearGradient id="shieldGreen" x1="16" y1="14" x2="64" y2="66" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#6EE7B7" />
        <stop offset="50%" stopColor="#10B981" />
        <stop offset="100%" stopColor="#047857" />
      </linearGradient>
    </defs>
    <path d="M40 12 L62 21 V39 C62 53 52 63 40 68 C28 63 18 53 18 39 V21 L40 12 Z" fill="url(#shieldGreen)" />
    <path d="M40 18 L56 24.5 V38.5 C56 49 48.5 57 40 61 C31.5 57 24 49 24 38.5 V24.5 L40 18 Z" fill="#ECFDF5" opacity="0.25" />
    <path d="M31 40 L37.5 46.5 L50 33" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Continuous3DIcon: React.FC = () => (
  <svg viewBox="0 0 80 80" fill="none" className="h-11 w-11 sm:h-12 sm:w-12 shrink-0 drop-shadow-[0_6px_12px_rgba(225,29,72,0.22)]" aria-hidden="true">
    <defs>
      <linearGradient id="trendGrad" x1="14" y1="56" x2="66" y2="18" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FB7185" />
        <stop offset="100%" stopColor="#E11D48" />
      </linearGradient>
    </defs>
    <rect x="16" y="46" width="11" height="18" rx="3" fill="#FDA4AF" />
    <rect x="34" y="34" width="11" height="30" rx="3" fill="#FB7185" />
    <rect x="52" y="22" width="11" height="42" rx="3" fill="url(#trendGrad)" />
    <path d="M16 38 L34 25 L56 14" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" />
    <path d="M48 13 H58 V23" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const VALUE_STYLES = [
  {
    Icon: HandsOn3DIcon,
    cardClass: 'border-orange-200/85 border-l-[5px] border-l-[#F97316] bg-gradient-to-r from-[#FFF7ED] via-[#FFFBF6] to-white',
    labelColor: 'text-[#EA580C]',
    pillClass: 'bg-[#FFEDD5] text-[#C2410C] border-orange-200/80',
    checkBg: 'bg-[#F97316]',
  },
  {
    Icon: ProblemSolving3DIcon,
    cardClass: 'border-sky-200/85 border-l-[5px] border-l-[#0EA5E9] bg-gradient-to-r from-[#EFF6FF] via-[#F7FAFF] to-white',
    labelColor: 'text-[#0284C7]',
    pillClass: 'bg-[#E0F2FE] text-[#0369A1] border-sky-200/80',
    checkBg: 'bg-[#0284C7]',
  },
  {
    Icon: Creativity3DIcon,
    cardClass: 'border-purple-200/85 border-t-[4px] border-t-[#7C3AED] bg-gradient-to-b from-[#F5F3FF] via-[#FAF8FF] to-white',
    labelColor: 'text-[#7C3AED]',
    pillClass: 'bg-[#EDE9FE] text-[#6D28D9] border-purple-200/80',
    checkBg: 'bg-[#7C3AED]',
  },
  {
    Icon: Responsible3DIcon,
    cardClass: 'border-emerald-200/85 border-t-[4px] border-t-[#10B981] bg-gradient-to-b from-[#ECFDF5] via-[#F6FEF9] to-white',
    labelColor: 'text-[#059669]',
    pillClass: 'bg-[#D1FAE5] text-[#047857] border-emerald-200/80',
    checkBg: 'bg-[#10B981]',
  },
  {
    Icon: Continuous3DIcon,
    cardClass: 'border-rose-200/85 border-t-[4px] border-t-[#F43F5E] bg-gradient-to-b from-[#FFF1F2] via-[#FFF8F9] to-white',
    labelColor: 'text-[#E11D48]',
    pillClass: 'bg-[#FFE4E6] text-[#BE123C] border-rose-200/80',
    checkBg: 'bg-[#F43F5E]',
  },
];

export const MissionSection: React.FC = () => {
  const topValues = siteConfig.mission.values.slice(0, 2);
  const bottomValues = siteConfig.mission.values.slice(2, 5);

  return (
    <ChapterShell
      id="mission"
      chapterNumber="03"
      theme="light"
      fullBleed={true}
      className="relative flex min-h-[100svh] h-auto overflow-visible w-full flex-col bg-[#FAF8F5] lg:items-center lg:justify-center select-none"
    >
      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-var(--header-h,64px))] h-auto w-full max-w-[1360px] flex-1 flex-col justify-between gap-2.5 sm:gap-3 overflow-visible px-4 pb-8 pt-[calc(var(--header-h,64px)+6px)] sm:px-6 lg:px-10 lg:pr-14 lg:pb-3.5 xl:px-12 xl:pr-16 xl:pb-4">

        {/* Top Header - Preserved Section Branding & Typography */}
        <header className="max-w-4xl text-center flex-none mx-auto">
          <div className="flex items-center justify-center gap-2 mb-0.5">
            <span className="h-[1px] w-6 sm:w-10 bg-gradient-to-r from-transparent to-[#b45309]" />
            <span className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#b45309]">
              {siteConfig.mission.eyebrow}
            </span>
            <span className="h-[1px] w-6 sm:w-10 bg-gradient-to-l from-transparent to-[#b45309]" />
          </div>
          <h2 className="font-serif text-xl sm:text-2xl lg:text-[28px] xl:text-[32px] font-bold leading-tight tracking-tight text-[#0F172A]">
            {siteConfig.mission.statement}
          </h2>
        </header>

        {/* 2 + 3 Asymmetric Bento Grid of Value Cards */}
        <div className="flex flex-none flex-col justify-center gap-2.5 sm:gap-3 xl:gap-3.5 my-auto">

          {/* Top Row: 2 Featured Horizontal Value Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5 sm:gap-3 xl:gap-4">
            {topValues.map((value, idx) => {
              const style = VALUE_STYLES[idx];
              const IconComp = style.Icon;
              return (
                <article
                  key={value.name}
                  className={`flex min-w-0 items-center gap-3 sm:gap-3.5 rounded-2xl border p-3 sm:p-3.5 xl:p-4 shadow-[0_8px_24px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${style.cardClass}`}
                >
                  <IconComp />

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2 mb-0.5">
                      <span className={`font-mono text-[9px] sm:text-[9.5px] font-extrabold uppercase tracking-[0.14em] ${style.labelColor}`}>
                        {value.num} · {value.pillar}
                      </span>
                      <div className="hidden sm:flex items-center gap-1">
                        {value.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`rounded-full border px-2 py-0.5 font-mono text-[7.5px] font-bold uppercase tracking-wide ${style.pillClass}`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <h3 className="font-serif text-[14.5px] sm:text-[15.5px] xl:text-[17px] font-bold text-[#0F172A] leading-tight">
                      {value.name}
                    </h3>
                    <p className="mt-0.5 font-sans text-[10.5px] sm:text-[11px] text-slate-600 leading-snug">
                      {value.description}
                    </p>

                    <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1">
                      {value.bullets.map((b) => (
                        <div key={b} className="flex items-center gap-1.5 text-[10px] sm:text-[10.5px] text-slate-700 font-medium">
                          <span className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full text-white ${style.checkBg}`}>
                            <Check className="h-2 w-2 stroke-[3]" />
                          </span>
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Bottom Row: 3 Balanced Vertical Value Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-3 xl:gap-4">
            {bottomValues.map((value, idx) => {
              const style = VALUE_STYLES[idx + 2];
              const IconComp = style.Icon;
              return (
                <article
                  key={value.name}
                  className={`flex min-w-0 flex-col justify-between rounded-2xl border p-3 sm:p-3.5 xl:p-4 shadow-[0_8px_24px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${style.cardClass}`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div>
                        <span className={`font-mono text-[9px] sm:text-[9.5px] font-extrabold uppercase tracking-[0.14em] block ${style.labelColor}`}>
                          {value.num} · {value.pillar}
                        </span>
                        <h3 className="mt-0.5 font-serif text-[14px] sm:text-[15px] xl:text-[16px] font-bold text-[#0F172A] leading-snug">
                          {value.name}
                        </h3>
                      </div>
                      <IconComp />
                    </div>

                    <p className="font-sans text-[10.5px] sm:text-[11px] text-slate-600 leading-snug">
                      {value.description}
                    </p>
                  </div>

                  <div className="mt-2 pt-2 border-t border-slate-200/70 flex flex-col gap-1">
                    {value.bullets.map((b) => (
                      <div key={b} className="flex items-start gap-1.5 text-[10px] sm:text-[10.5px] text-slate-700 leading-tight font-medium">
                        <span className={`mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full text-white ${style.checkBg}`}>
                          <Check className="h-2 w-2 stroke-[3]" />
                        </span>
                        <span>{b}</span>
                      </div>
                    ))}

                    <div className="flex flex-wrap items-center gap-1 pt-1">
                      {value.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`rounded-full border px-2 py-0.5 font-mono text-[7.5px] font-bold uppercase tracking-wide ${style.pillClass}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Bottom Royal-Navy Mission Quote Banner Card */}
        <footer className="flex-none">
          <div className="mx-auto max-w-4xl rounded-2xl border border-sky-400/20 bg-gradient-to-r from-[#092554] via-[#0D3370] to-[#081F47] px-4 py-2 sm:px-6 sm:py-2.5 shadow-[0_10px_28px_rgba(8,31,71,0.22)] flex items-center justify-center gap-2.5 text-center">
            <Sparkles className="h-4 w-4 text-[#FBBF24] shrink-0 hidden sm:block" aria-hidden="true" />
            <p className="font-serif italic text-xs sm:text-[13px] lg:text-[14px] font-semibold text-white tracking-wide">
              &ldquo;From Curiosity to Engineering and Innovation &mdash;{' '}
              <span className="text-[#FFCA64]">learning by building real solutions.</span>&rdquo;
            </p>
          </div>
        </footer>
      </div>
    </ChapterShell>
  );
};

export default MissionSection;
