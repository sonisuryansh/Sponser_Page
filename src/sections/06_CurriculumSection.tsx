import React, { useState, useEffect, useRef, useCallback } from 'react';
import { siteConfig } from '../config/content.config';
import { ChapterShell } from '../components/ChapterShell';
import {
  Code2,
  Cpu,
  Binary,
  Plane,
  BarChart3,
  Network,
  Cloud,
  Target,
  Wrench,
  Sliders,
  Wind,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import gsap from 'gsap';

interface GradeMeta {
  icon: React.ReactNode;
  iconColor: string;
  image: string;
  chipIcons: [React.ReactNode, React.ReactNode, React.ReactNode];
}

interface ChipDetail {
  title: string;
  subtitle: string;
}

const STAGE_CHIP_DETAILS: Record<string, [ChipDetail, ChipDetail, ChipDetail]> = {
  'grade-3-4': [
    { title: 'Block-Based Coding', subtitle: 'Sequential loops, logic & visual sprites' },
    { title: 'Foundational Design', subtitle: 'Interactive canvas & spatial coordinates' },
    { title: 'Algorithmic Thinking', subtitle: 'Problem decomposition & step logic' },
  ],
  'grade-5-6': [
    { title: 'Physical Computing', subtitle: 'Breadboard circuits & DC motor control' },
    { title: 'Sensory Feedback', subtitle: 'Light & tactile sensors with live triggers' },
    { title: 'Visual Programming', subtitle: 'Bridging digital code with mechanical builds' },
  ],
  'grade-7-8': [
    { title: 'Python Programming', subtitle: 'Text-based syntax, functions & structures' },
    { title: 'Microcontroller Logic', subtitle: 'Real-time GPIO sensor input & PWM motors' },
    { title: 'Data Structures', subtitle: 'Telemetry arrays, sensor logs & debugging' },
  ],
  'grade-9': [
    { title: 'Connected Sensors', subtitle: 'Multi-node IoT telemetry & data logging' },
    { title: 'Systems Thinking', subtitle: 'Closed-loop feedback & flight aerodynamics' },
    { title: 'Showcase Prototype', subtitle: 'Annual engineering exhibition readiness' },
  ],
  'grade-10': [
    { title: 'Data Analytics', subtitle: 'Data wrangling, cleaning & statistical trends' },
    { title: 'Hypothesis Testing', subtitle: 'Variance analysis, outliers & sensor verification' },
    { title: 'Capstone Portfolio', subtitle: 'End-to-end prototype build & peer defense' },
  ],
  'grade-11': [
    { title: 'Model Architecture', subtitle: 'Supervised weights, loss curves & inference' },
    { title: 'Statistical Inference', subtitle: 'Predictive metrics, feature modeling & data' },
    { title: 'Applied Exploration', subtitle: 'Edge intelligence & ethical guardrails' },
  ],
  'grade-12': [
    { title: 'Vision Models', subtitle: 'Neural camera classification & object detection' },
    { title: 'Integrated Robotics', subtitle: '3-DOF inverse kinematics & feedback control' },
    { title: 'Senior Portfolio', subtitle: 'Comprehensive accredited capstone defense' },
  ],
};

const GRADE_META: GradeMeta[] = [
  {
    // Grades 3–4
    icon: <Code2 className="w-4 h-4" />,
    iconColor: '#0284C7',
    image: '/assets/stage_grade_01.webp',
    chipIcons: [
      <Code2 key="1" className="w-4 h-4 text-[#0284C7]" />,
      <Sliders key="2" className="w-4 h-4 text-[#9333EA]" />,
      <Wind key="3" className="w-4 h-4 text-[#16A34A]" />,
    ],
  },
  {
    // Grades 5–6
    icon: <Cpu className="w-4 h-4" />,
    iconColor: '#0284C7',
    image: '/assets/stage_grade_02.webp',
    chipIcons: [
      <Wrench key="1" className="w-4 h-4 text-[#0284C7]" />,
      <Cpu key="2" className="w-4 h-4 text-[#9333EA]" />,
      <Wind key="3" className="w-4 h-4 text-[#16A34A]" />,
    ],
  },
  {
    // Grades 7–8
    icon: <Binary className="w-4 h-4" />,
    iconColor: '#D97706',
    image: '/assets/stage_grade_03.webp',
    chipIcons: [
      <Code2 key="1" className="w-4 h-4 text-[#0284C7]" />,
      <Sliders key="2" className="w-4 h-4 text-[#9333EA]" />,
      <Cpu key="3" className="w-4 h-4 text-[#16A34A]" />,
    ],
  },
  {
    // Grade 9
    icon: <Plane className="w-4 h-4" />,
    iconColor: '#EA580C',
    image: '/assets/stage_grade_04.webp',
    chipIcons: [
      <Plane key="1" className="w-4 h-4 text-[#0284C7]" />,
      <Sliders key="2" className="w-4 h-4 text-[#9333EA]" />,
      <Wind key="3" className="w-4 h-4 text-[#16A34A]" />,
    ],
  },
  {
    // Grade 10
    icon: <BarChart3 className="w-4 h-4" />,
    iconColor: '#0D9488',
    image: '/assets/stage_grade_05.webp',
    chipIcons: [
      <BarChart3 key="1" className="w-4 h-4 text-[#0284C7]" />,
      <Sliders key="2" className="w-4 h-4 text-[#9333EA]" />,
      <Target key="3" className="w-4 h-4 text-[#16A34A]" />,
    ],
  },
  {
    // Grade 11
    icon: <Network className="w-4 h-4" />,
    iconColor: '#9333EA',
    image: '/assets/stage_grade_06.webp',
    chipIcons: [
      <Network key="1" className="w-4 h-4 text-[#0284C7]" />,
      <Sliders key="2" className="w-4 h-4 text-[#9333EA]" />,
      <Target key="3" className="w-4 h-4 text-[#16A34A]" />,
    ],
  },
  {
    // Grade 12
    icon: <Cloud className="w-4 h-4" />,
    iconColor: '#2563EB',
    image: '/assets/stage_grade_06.webp',
    chipIcons: [
      <Cloud key="1" className="w-4 h-4 text-[#0284C7]" />,
      <Cpu key="2" className="w-4 h-4 text-[#9333EA]" />,
      <Target key="3" className="w-4 h-4 text-[#16A34A]" />,
    ],
  },
];

export const CurriculumSection: React.FC = () => {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [isSectionActive, setIsSectionActive] = useState(false);
  const steppableRef = useRef<HTMLDivElement>(null);
  const activeStageIndexRef = useRef(activeStageIndex);
  const lastStepTimeRef = useRef(0);
  const contentAreaRef = useRef<HTMLDivElement>(null);
  const imageAreaRef = useRef<HTMLDivElement>(null);
  const tabButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tabsContainerRef = useRef<HTMLDivElement>(null);

  const allStages = [
    ...siteConfig.curriculum.stages,
    ...(siteConfig.showBeyondGrade10 ? siteConfig.curriculum.beyondGrade10 : []),
  ];

  useEffect(() => {
    activeStageIndexRef.current = activeStageIndex;
    const activeBtn = tabButtonRefs.current[activeStageIndex];
    const container = tabsContainerRef.current;
    if (activeBtn && container) {
      const scrollTarget = activeBtn.offsetLeft - container.clientWidth / 2 + activeBtn.clientWidth / 2;
      container.scrollTo({
        left: Math.max(0, scrollTarget),
        behavior: 'smooth',
      });
    }
  }, [activeStageIndex]);

  // Detect whether Section 06 is currently visible and active in viewport
  useEffect(() => {
    const el = contentAreaRef.current;
    if (!el) return;

    const checkActive = () => {
      const slideWrapper = el.closest<HTMLElement>('.slide-item');
      if (slideWrapper) {
        const visible =
          slideWrapper.style.visibility === 'visible' && slideWrapper.style.opacity !== '0';
        setIsSectionActive(visible);
        return visible;
      }
      setIsSectionActive(true);
      return true;
    };

    checkActive();

    const slideWrapper = el.closest<HTMLElement>('.slide-item');
    let observer: MutationObserver | null = null;
    if (slideWrapper) {
      observer = new MutationObserver(() => {
        checkActive();
      });
      observer.observe(slideWrapper, { attributes: true, attributeFilter: ['style', 'class'] });
    }

    const pollTimer = setInterval(checkActive, 500);

    return () => {
      observer?.disconnect();
      clearInterval(pollTimer);
    };
  }, []);

  // Step forward or backward through grades with rate limiting & boundary check
  const stepStage = useCallback(
    (dir: number): boolean => {
      const now = Date.now();
      // 360ms rate limit ensures each wheel tick advances exactly one grade cleanly without skipping
      if (now - lastStepTimeRef.current < 360) {
        return true; // Still within cooldown: swallow momentum scroll events!
      }

      const cur = activeStageIndexRef.current;
      if (dir > 0) {
        if (cur < allStages.length - 1) {
          lastStepTimeRef.current = now;
          const next = cur + 1;
          activeStageIndexRef.current = next;
          setActiveStageIndex(next);
          return true;
        }
        return false; // Boundary reached (Grade 12): allow slide transition
      } else if (dir < 0) {
        if (cur > 0) {
          lastStepTimeRef.current = now;
          const prev = cur - 1;
          activeStageIndexRef.current = prev;
          setActiveStageIndex(prev);
          return true;
        }
        return false; // Boundary reached (Grades 3–4): allow slide transition back
      }
      return false;
    },
    [allStages.length]
  );

  // Step through curriculum stages on SlideTransitions step events & reset on enter
  useEffect(() => {
    const el = steppableRef.current;
    if (!el) return;

    const handleStep = (e: Event) => {
      const customEvent = e as CustomEvent<{ direction: number }>;
      const dir = customEvent.detail?.direction || 1;
      const handled = stepStage(dir);
      if (handled) {
        e.preventDefault();
      }
    };

    const handleEnter = (e: Event) => {
      const customEvent = e as CustomEvent<{ direction: number }>;
      const dir = customEvent.detail?.direction || 1;
      const targetIdx = dir > 0 ? 0 : allStages.length - 1;
      activeStageIndexRef.current = targetIdx;
      setActiveStageIndex(targetIdx);
    };

    el.addEventListener('slide:step', handleStep);
    el.addEventListener('slide:enter', handleEnter);

    return () => {
      el.removeEventListener('slide:step', handleStep);
      el.removeEventListener('slide:enter', handleEnter);
    };
  }, [stepStage, allStages.length]);

  // Arrow key navigation when section is visible
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA' ||
        document.querySelector('[aria-modal="true"]') ||
        !isSectionActive
      ) {
        return;
      }

      if (e.key === 'ArrowRight') {
        const handled = stepStage(1);
        if (handled) {
          e.preventDefault();
        }
      } else if (e.key === 'ArrowLeft') {
        const handled = stepStage(-1);
        if (handled) {
          e.preventDefault();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSectionActive, stepStage]);

  // Gentle transition when active stage changes
  useEffect(() => {
    if (contentAreaRef.current) {
      gsap.fromTo(
        contentAreaRef.current.querySelectorAll('.stage-anim'),
        { opacity: 0.25, y: 12 },
        { opacity: 1, y: 0, duration: 0.35, stagger: 0.04, ease: 'power2.out' }
      );
    }
    if (imageAreaRef.current) {
      gsap.fromTo(
        imageAreaRef.current,
        { opacity: 0.35, scale: 1.02 },
        { opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out' }
      );
    }
  }, [activeStageIndex]);

  const currentStage = allStages[activeStageIndex];
  const meta = GRADE_META[activeStageIndex] || GRADE_META[0];

  // Format grade label into "Grade" + colored number (e.g. "Grade" & "9" or "Grades" & "3–4")
  const renderGradeHeadline = (label: string) => {
    const parts = label.split(' ');
    if (parts.length >= 2) {
      return (
        <>
          <span>{parts[0]}</span>{' '}
          <span className="text-[#EA580C] font-extrabold">{parts.slice(1).join(' ')}</span>
        </>
      );
    }
    return <span>{label}</span>;
  };

  return (
    <ChapterShell
      id="curriculum"
      chapterNumber="07"
      theme="light"
      fullBleed={true}
      className="relative w-full min-h-[100svh] h-auto overflow-visible bg-[#FAF6EE] select-none"
    >
      {/* Main Viewport Container - Centered card without empty vertical void */}
      <div
        ref={steppableRef}
        data-steppable="true"
        className="relative w-full h-auto min-h-[calc(100svh-var(--header-h,64px))] flex-1 flex flex-col justify-center items-center pt-[calc(var(--header-h,64px)+2px)] pb-4 sm:pb-5 lg:pb-3 px-3 sm:px-5 lg:px-6 lg:pr-14 xl:px-8 xl:pr-14 box-border select-none z-10 max-w-[1440px] mx-auto overflow-visible"
      >
        {/* Main Unified Inset Card */}
        <div className="relative w-full h-auto my-auto bg-white rounded-2xl sm:rounded-3xl shadow-[0_18px_50px_rgba(15,23,42,0.06)] border border-slate-200/80 p-2.5 sm:p-3.5 lg:p-3.5 flex flex-col box-border gap-1.5 sm:gap-2 overflow-hidden">

          {/* Middle Layout (Sidebar + Main Content + Photo) */}
          <div className="w-full flex flex-col sm:flex-row items-stretch min-h-0 gap-2.5 sm:gap-3.5 lg:gap-4 overflow-hidden">

            {/* ─── Left Sidebar: "LEARNING JOURNEY" & Vertical Grade Tabs with Icons ─── */}
            <div className="w-full sm:w-44 lg:w-48 xl:w-52 border-b sm:border-b-0 sm:border-r border-slate-200/80 bg-[#F4F8FF]/85 rounded-xl sm:rounded-2xl flex flex-col py-2 sm:py-3 px-2 sm:px-2.5 select-none shrink-0">
              <div className="flex flex-col h-full">
                {/* Header Label with mobile swipe hint */}
                <div className="flex items-center justify-between px-2 pt-1 mb-1.5 sm:mb-2">
                  <span className="font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.22em] text-slate-500 font-bold block">
                    Learning Journey
                  </span>
                  <span className="sm:hidden font-mono text-[9px] text-[#F97316] font-semibold">
                    {activeStageIndex + 1}/{allStages.length}
                  </span>
                </div>

                {/* Grade Buttons List with Colorful Icons & Touch Scroll */}
                <div
                  ref={tabsContainerRef}
                  role="tablist"
                  aria-label="Grade level curriculum tabs"
                  className="flex sm:flex-col gap-1 sm:gap-1.5 flex-1 sm:justify-between overflow-x-auto sm:overflow-y-auto pb-1 sm:pb-0 touch-pan-x overscroll-x-contain scroll-smooth no-scrollbar w-full min-h-0"
                  style={{ WebkitOverflowScrolling: 'touch' }}
                >
                  {allStages.map((stage, idx) => {
                    const isActive = activeStageIndex === idx;
                    const itemMeta = GRADE_META[idx] || GRADE_META[0];

                    return (
                      <button
                        key={stage.id}
                        role="tab"
                        aria-selected={isActive}
                        ref={(el) => {
                          tabButtonRefs.current[idx] = el;
                        }}
                        onClick={() => setActiveStageIndex(idx)}
                        className={`group relative flex items-center gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 sm:flex-1 text-left cursor-pointer transition-all rounded-xl text-[11px] sm:text-[12px] font-semibold shrink-0 whitespace-nowrap ${isActive
                            ? 'bg-gradient-to-r from-[#FFF7ED] to-white text-[#0F172A] border border-orange-200/90 sm:border-l-[4px] sm:border-l-[#F97316] shadow-xs font-bold'
                            : 'text-slate-600 hover:bg-white/75 hover:text-[#0F172A] border border-transparent'
                          }`}
                        aria-label={`Go to ${stage.gradeLabel}`}
                      >
                        <span
                          className="shrink-0 transition-transform group-hover:scale-110"
                          style={{ color: isActive ? '#F97316' : itemMeta.iconColor }}
                        >
                          {itemMeta.icon}
                        </span>
                        <span className="whitespace-nowrap tracking-tight">{stage.gradeLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* ─── Main Content Column ─── */}
            <div
              ref={contentAreaRef}
              className="flex-1 min-w-0 flex flex-col overflow-hidden py-0.5 px-0.5 sm:px-1"
            >
              <div className="flex flex-col gap-1.5 sm:gap-2 min-h-0">
                {/* 1. Large Grade Headline with Orange Accent */}
                <div className="stage-anim">
                  <h2 className="font-serif text-xl sm:text-2xl lg:text-[28px] xl:text-[32px] font-bold text-[#0F172A] tracking-tight leading-tight mb-1 text-center">
                    {renderGradeHeadline(currentStage.gradeLabel)}
                  </h2>

                  {/* Orange Accent Bar Under Headline */}
                  <div className="w-10 sm:w-12 h-1 bg-[#EA580C] rounded-full mb-1.5 mx-auto" />
                </div>

                {/* 2. Stage Title */}
                <h3 className="stage-anim font-serif text-base sm:text-lg lg:text-[18px] font-bold text-[#0F172A] leading-tight tracking-tight mb-0.5">
                  {currentStage.title}
                </h3>

                {/* 3. Focus / Subtitle */}
                <p className="stage-anim font-sans text-[11px] sm:text-[11.5px] text-[#64748B] leading-snug mb-1.5 font-normal max-w-xl">
                  {currentStage.focus}
                </p>

                {/* 4. 3 Enriched Feature Chips */}
                {(() => {
                  const stageChips = STAGE_CHIP_DETAILS[currentStage.id] || STAGE_CHIP_DETAILS['grade-10'];
                  return (
                    <div className="stage-anim grid grid-cols-1 sm:grid-cols-3 gap-1.5 sm:gap-2 mb-1">
                      {/* Chip 1: Blue Theme */}
                      <div className="flex items-start gap-1.5 p-1.5 sm:p-2 rounded-xl bg-gradient-to-br from-[#EFF6FF] to-[#E0F2FE]/60 border border-sky-200/90 shadow-2xs">
                        <div className="w-5 h-5 rounded-md bg-white border border-sky-200/80 flex items-center justify-center shrink-0 mt-0.5">
                          {meta.chipIcons[0]}
                        </div>
                        <div className="min-w-0">
                          <span className="font-sans text-[10px] sm:text-[10.5px] font-bold text-[#0F172A] leading-tight block">
                            {stageChips[0].title}
                          </span>
                          <span className="font-sans text-[9.5px] sm:text-[10px] text-[#0284C7] leading-snug block mt-0.5 font-medium">
                            {stageChips[0].subtitle}
                          </span>
                        </div>
                      </div>

                      {/* Chip 2: Purple Theme */}
                      <div className="flex items-start gap-1.5 p-1.5 sm:p-2 rounded-xl bg-gradient-to-br from-[#F5F3FF] to-[#EDE9FE]/60 border border-purple-200/90 shadow-2xs">
                        <div className="w-5 h-5 rounded-md bg-white border border-purple-200/80 flex items-center justify-center shrink-0 mt-0.5">
                          {meta.chipIcons[1]}
                        </div>
                        <div className="min-w-0">
                          <span className="font-sans text-[10px] sm:text-[10.5px] font-bold text-[#0F172A] leading-tight block">
                            {stageChips[1].title}
                          </span>
                          <span className="font-sans text-[9.5px] sm:text-[10px] text-[#7C3AED] leading-snug block mt-0.5 font-medium">
                            {stageChips[1].subtitle}
                          </span>
                        </div>
                      </div>

                      {/* Chip 3: Green Theme */}
                      <div className="flex items-start gap-1.5 p-1.5 sm:p-2 rounded-xl bg-gradient-to-br from-[#ECFDF5] to-[#D1FAE5]/60 border border-emerald-200/90 shadow-2xs">
                        <div className="w-5 h-5 rounded-md bg-white border border-emerald-200/80 flex items-center justify-center shrink-0 mt-0.5">
                          {meta.chipIcons[2]}
                        </div>
                        <div className="min-w-0">
                          <span className="font-sans text-[10px] sm:text-[10.5px] font-bold text-[#0F172A] leading-tight block">
                            {stageChips[2].title}
                          </span>
                          <span className="font-sans text-[9.5px] sm:text-[10px] text-[#059669] leading-snug block mt-0.5 font-medium">
                            {stageChips[2].subtitle}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })()}

                {/* 5. "Students can..." Callout Box */}
                {currentStage.outcome && (
                  <div className="stage-anim p-1.5 sm:p-2 rounded-xl bg-gradient-to-r from-[#FFF7ED] via-[#FFFAF3] to-white border border-orange-200/80 border-l-[4px] border-l-[#F97316] flex items-start gap-2 shadow-2xs mb-1">
                    <div className="w-5 h-5 rounded-full bg-[#F97316] flex items-center justify-center shrink-0 text-white mt-0.5">
                      <Target className="w-3 h-3" />
                    </div>
                    <div>
                      <span className="font-serif font-bold text-[10.5px] sm:text-[11px] text-[#C2410C] block leading-tight mb-0.5">
                        Students can...
                      </span>
                      <p className="font-sans text-[10.5px] sm:text-[11px] text-[#475569] leading-snug font-normal">
                        {currentStage.outcome}
                      </p>
                    </div>
                  </div>
                )}

                {/* 5b. Hands-on Term Capstone & Hardware Lab Platform Cards */}
                {currentStage.termProject && (
                  <div className="stage-anim grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5 flex-1 min-h-0 items-stretch">
                    {/* Term Project Card */}
                    <div className="p-2.5 rounded-xl bg-gradient-to-b from-[#FFF7ED]/70 to-white border border-orange-200/80 border-t-[3px] border-t-[#F97316] shadow-2xs flex flex-col justify-between min-h-0 h-full overflow-hidden">
                      <div data-zone-scroll="true" className="curriculum-detail-scroll flex-1 min-h-0 flex flex-col overflow-y-auto overscroll-contain pr-1">
                        <div className="flex items-center justify-between mb-0.5">
                          <span className="font-mono text-[8.5px] sm:text-[9px] uppercase tracking-wider text-[#C2410C] font-bold flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
                            Hands-on Term Project
                          </span>
                        </div>
                        <h4 className="font-serif font-bold text-[12.5px] sm:text-[13.5px] text-[#0F172A] leading-snug mb-0.5">
                          {currentStage.termProject}
                        </h4>
                        <p className="font-sans text-[10px] sm:text-[10.5px] text-[#475569] leading-snug mb-1 font-normal">
                          {currentStage.termProjectDesc}
                        </p>

                        {/* Term Project Key Highlights */}
                        {currentStage.termProjectHighlights && currentStage.termProjectHighlights.length > 0 && (
                          <div className="pt-1 border-t border-orange-200/50">
                            <span className="font-mono text-[8px] sm:text-[8.5px] uppercase tracking-wider text-[#64748B] font-bold block mb-0.5">
                              Key Build Deliverables
                            </span>
                            <ul className="space-y-0.5">
                              {currentStage.termProjectHighlights.map((hl, i) => (
                                <li key={i} className="flex items-start gap-1 text-[10px] sm:text-[10.5px] text-[#334155] leading-snug font-medium">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#F97316] shrink-0 mt-1 shadow-2xs" />
                                  <span>{hl}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                      </div>

                      {/* Milestone Footer Badge */}
                      {currentStage.termProjectDeliverable && (
                        <div className="mt-1 pt-1 border-t border-orange-200/50 flex-none">
                          <div className="px-2 py-0.5 rounded-lg bg-[#FFF7ED] border border-orange-200 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 min-w-0">
                            <CheckCircle2 className="w-3 h-3 text-[#F97316] shrink-0" />
                            <span className="font-mono text-[8px] sm:text-[8.5px] uppercase font-bold text-[#C2410C] shrink-0">Milestone:</span>
                            <span className="font-sans text-[9.5px] sm:text-[10px] font-bold text-[#9A3412] leading-snug min-w-0">
                              {currentStage.termProjectDeliverable.replace(/^Milestone:\s*/, '')}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Lab Hardware & Tools Card */}
                    <div className="p-2.5 rounded-xl bg-gradient-to-b from-[#EFF6FF]/75 to-white border border-sky-200/80 border-t-[3px] border-t-[#0284C7] shadow-2xs flex flex-col justify-between min-h-0 h-full overflow-hidden">
                      <div data-zone-scroll="true" className="curriculum-detail-scroll flex-1 min-h-0 flex flex-col overflow-y-auto overscroll-contain pr-1">
                        <div className="flex items-center justify-between mb-0.5">
                          <span className="font-mono text-[8.5px] sm:text-[9px] uppercase tracking-wider text-[#0284C7] font-bold flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />
                            Lab Platform &amp; Hardware
                          </span>
                        </div>
                        <h4 className="font-serif font-bold text-[12.5px] sm:text-[13.5px] text-[#0F172A] leading-snug mb-0.5">
                          {currentStage.hardwarePlatform}
                        </h4>
                        <p className="font-sans text-[10px] sm:text-[10.5px] text-[#475569] leading-snug mb-1 font-normal">
                          {currentStage.hardwarePlatformDesc}
                        </p>

                        {/* Hardware & Tools Specification Highlights */}
                        {currentStage.hardwarePlatformTools && currentStage.hardwarePlatformTools.length > 0 && (
                          <div className="pt-1 border-t border-sky-200/50">
                            <span className="font-mono text-[8px] sm:text-[8.5px] uppercase tracking-wider text-[#64748B] font-bold block mb-0.5">
                              Hardware &amp; Toolchain Setup
                            </span>
                            <ul className="space-y-0.5">
                              {currentStage.hardwarePlatformTools.map((tool, i) => (
                                <li key={i} className="flex items-start gap-1 text-[10px] sm:text-[10.5px] text-[#334155] leading-snug font-medium">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7] shrink-0 mt-1 shadow-2xs" />
                                  <span>{tool}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                      </div>

                      {/* Lab Standard Environment Footer Badge */}
                      {currentStage.hardwareEnvironment && (
                        <div className="mt-1 pt-1 border-t border-sky-200/50 flex-none">
                          <div className="px-2 py-0.5 rounded-lg bg-[#EFF6FF] border border-sky-200 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 min-w-0">
                            <Cpu className="w-3 h-3 text-[#0284C7] shrink-0" />
                            <span className="font-mono text-[8px] sm:text-[8.5px] uppercase font-bold text-[#0284C7] shrink-0">Standard:</span>
                            <span className="font-sans text-[9.5px] sm:text-[10px] font-bold text-[#0369A1] leading-snug min-w-0">
                              {currentStage.hardwareEnvironment.replace(/^Standard:\s*/, '')}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Mobile/Tablet Fallback Button (when photo column is hidden on < lg) */}
                <div className="lg:hidden flex items-center justify-end pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      if (activeStageIndex < allStages.length - 1) {
                        setActiveStageIndex(activeStageIndex + 1);
                      } else {
                        window.dispatchEvent(new CustomEvent('go-to-slide', { detail: 7 }));
                      }
                    }}
                    className="group inline-flex items-center gap-1.5 text-[10.5px] font-mono font-bold uppercase tracking-[0.16em] text-[#0F172A] hover:text-[#F97316] transition-colors cursor-pointer py-1"
                  >
                    <span>{activeStageIndex < allStages.length - 1 ? `Next Grade: ${allStages[activeStageIndex + 1].gradeLabel}` : 'Discover Student Showcase'}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1 text-[#F97316]" />
                  </button>
                </div>
              </div>
            </div>

            {/* ─── Right Photo Column with Curved Orange Edge & Unclipped 4:3 Stage Frame ─── */}
            <div
              ref={imageAreaRef}
              className="hidden lg:flex w-[275px] xl:w-[325px] shrink-0 flex-col justify-center h-full pt-4 lg:pt-5 pb-0.5 gap-2"
            >
              <div className="relative flex flex-col justify-between">
                <div
                  aria-hidden="true"
                  className="absolute -left-1.5 -top-1.5 bottom-1.5 right-1.5 rounded-tl-[64px] rounded-tr-2xl rounded-b-2xl bg-gradient-to-b from-[#F97316] to-[#EA580C] shadow-md"
                />
                <div className="relative rounded-tl-[60px] rounded-tr-2xl rounded-b-2xl overflow-hidden border-[3px] border-white shadow-md group bg-[#071633] flex flex-col">
                  {/* 4:3 Stage Photo / Diagram container prevents left/right label clipping */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B1E3B]">
                    <img
                      src={meta.image}
                      alt={`${currentStage.gradeLabel} hardware and curriculum session`}
                      className="w-full h-full object-cover object-center filter saturate-[0.95] contrast-[1.03] group-hover:scale-104 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071633]/55 via-transparent to-transparent pointer-events-none" />

                    {/* Orange Pill Grade Tag */}
                    <div className="absolute top-2.5 right-2.5 z-10 bg-[#F97316] px-2.5 py-0.5 rounded-full shadow-xs flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-white" />
                      <span className="font-mono text-[9px] font-bold text-white uppercase tracking-wider">
                        {currentStage.gradeLabel}
                      </span>
                    </div>
                  </div>

                  {/* Royal-Navy Footer Strip (separated from image so no labels are obscured) */}
                  <div className="relative z-10 bg-gradient-to-r from-[#092554] via-[#0D3370] to-[#081F47] p-3 text-white border-t border-sky-400/20">
                    <span className="font-mono text-[8.5px] uppercase tracking-wider block text-[#FBBF24] font-bold mb-0.5">
                      Hands-On Student Platform
                    </span>
                    <span className="font-serif text-[13.5px] xl:text-[14.5px] font-bold leading-snug text-white block">
                      {currentStage.termProject || currentStage.title}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Button Located Under Image */}
              <div className="w-full flex items-center justify-end px-1 pt-0.5">
                <button
                  type="button"
                  onClick={() => {
                    if (activeStageIndex < allStages.length - 1) {
                      setActiveStageIndex(activeStageIndex + 1);
                    } else {
                      window.dispatchEvent(new CustomEvent('go-to-slide', { detail: 7 }));
                    }
                  }}
                  className="group inline-flex items-center gap-2 text-[10.5px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-[#0F172A] hover:text-[#F97316] transition-colors cursor-pointer py-1"
                >
                  <span>{activeStageIndex < allStages.length - 1 ? `Next Grade: ${allStages[activeStageIndex + 1].gradeLabel}` : 'Discover Student Showcase'}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1 text-[#F97316]" />
                </button>
              </div>
            </div>

          </div>

        </div>
      </div>
    </ChapterShell>
  );
};

export default CurriculumSection;
