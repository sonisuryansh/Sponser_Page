import React, { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { siteConfig } from '../config/content.config';
import { ChapterShell } from '../components/ChapterShell';

interface HeroSectionProps {
  onNavigateNext: () => void;
  onOpenContact?: () => void;
  onExploreCurriculum?: () => void;
  isReady?: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigateNext,
  isReady = false,
}) => {
  const [fallbackReady, setFallbackReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setFallbackReady(true), 2600);
    return () => clearTimeout(timer);
  }, []);

  const shouldLightDomains = isReady || fallbackReady;

  const handleDomainClick = () => {
    window.dispatchEvent(new CustomEvent('go-to-slide', { detail: 3 }));
  };

  return (
    <ChapterShell
      id="home"
      chapterNumber="01"
      theme="dark"
      media={siteConfig.hero.backgroundImage}
      overlayOpacity={0.18}
      fullBleed={true}
      className="select-none relative flex items-center justify-center min-h-[100svh] w-full"
    >
      {/* Gentle central contrast scrim so lifted drone stays clearly visible around text */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(7, 10, 15, 0.45) 0%, rgba(7, 10, 15, 0.08) 22%, rgba(7, 10, 15, 0.14) 76%, rgba(7, 10, 15, 0.52) 100%), radial-gradient(ellipse 68% 52% at 50% 47%, rgba(7, 10, 15, 0.52) 0%, rgba(7, 10, 15, 0.18) 65%, transparent 100%)',
        }}
      />

      <div className="w-full flex-1 flex flex-col justify-center items-center text-center py-6 relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 my-auto box-border">
        {/* Wordmark */}
        <h1 className="font-serif font-bold whitespace-nowrap text-[10.5vw] sm:text-[64px] md:text-[78px] lg:text-[92px] xl:text-[104px] leading-[1.02] tracking-tight text-white select-none drop-shadow-[0_6px_30px_rgba(0,0,0,0.75)]">
          {siteConfig.hero.title}
        </h1>

        {/* Meaning line */}
        <p className="font-sans text-sm sm:text-base md:text-[18px] text-white/92 font-normal tracking-wide mt-2.5 sm:mt-3.5 max-w-xl mx-auto drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]">
          {siteConfig.hero.subline}
        </p>

        {/* Tagline */}
        <p className="font-serif italic text-[15px] sm:text-lg md:text-[21px] text-[#F5C572] font-normal tracking-wide mt-2 sm:mt-2.5 drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
          {siteConfig.hero.tagline}
        </p>

        {/* Quiet separator */}
        <div className="w-20 h-px bg-white/25 mx-auto my-4 sm:my-5" aria-hidden="true" />

        {/* Four domains as one quiet line — light up sequentially on load, then remain still */}
        <nav
          aria-label="Technology domains"
          className="flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-3.5 gap-y-1.5 max-w-4xl mx-auto"
        >
          {siteConfig.hero.domains.map((domain, idx) => (
            <React.Fragment key={domain}>
              {idx > 0 && (
                <span
                  aria-hidden="true"
                  className={`text-white/30 text-xs sm:text-sm select-none ${idx === 2 ? 'hidden sm:inline' : ''}`}
                >
                  |
                </span>
              )}
              <button
                type="button"
                onClick={handleDomainClick}
                className={`font-sans text-xs sm:text-[13.5px] md:text-[14.5px] font-medium tracking-wide cursor-pointer transition-colors hover:text-[#F5C572] focus:outline-none focus-visible:underline ${
                  shouldLightDomains ? 'hero-domain-lit' : 'hero-domain-idle'
                }`}
                style={
                  shouldLightDomains
                    ? { animationDelay: `${0.15 + idx * 0.42}s`, animationFillMode: 'both' }
                    : undefined
                }
              >
                {domain}
              </button>
            </React.Fragment>
          ))}
        </nav>

        {/* Hidden button for assistive navigation */}
        <button
          onClick={onNavigateNext}
          className="sr-only focus:not-sr-only focus:fixed focus:top-20 focus:left-6 px-4 py-2 bg-white text-black text-xs uppercase"
        >
          Skip to next section
        </button>
      </div>

      {/* Small bottom Scroll cue */}
      <div className="absolute bottom-5 sm:bottom-7 left-1/2 -translate-x-1/2 z-20">
        <button
          type="button"
          onClick={onNavigateNext}
          aria-label="Scroll to next section"
          className="group flex flex-col items-center gap-1 text-white/80 hover:text-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-white/60 px-3 py-1"
        >
          <span className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.28em] drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]">
            Scroll
          </span>
          <ChevronDown className="w-4 h-4 text-white/75 group-hover:text-[#F5C572] group-hover:translate-y-0.5 transition-all drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]" />
        </button>
      </div>
    </ChapterShell>
  );
};
