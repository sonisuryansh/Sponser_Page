import React, { useState, useRef, useEffect } from 'react';
import { siteConfig, type ProjectItem } from '../config/content.config';
import { ChapterShell } from '../components/ChapterShell';
import {
  ArrowRight,
  X,
  Maximize2,
  Bot,
  Activity,
  Plane,
  Cpu,
  Wrench,
  CheckCircle2,
} from 'lucide-react';

interface ProjectStyleMeta {
  color: string;
  bgLight: string;
  borderLight: string;
  textColor: string;
  pillBorder: string;
  icon: React.ReactNode;
}

const PROJECT_META: Record<string, ProjectStyleMeta> = {
  'proj-1': {
    // Autonomous Obstacle Rover - Robotics
    color: '#0284C7',
    bgLight: 'rgba(2, 132, 199, 0.08)',
    borderLight: 'rgba(2, 132, 199, 0.25)',
    textColor: '#0369A1',
    pillBorder: '#38BDF8',
    icon: <Bot className="w-3.5 h-3.5" />,
  },
  'proj-2': {
    // Environmental Sensor Station - Data/IoT
    color: '#0D9488',
    bgLight: 'rgba(13, 148, 136, 0.08)',
    borderLight: 'rgba(13, 148, 136, 0.25)',
    textColor: '#0F766E',
    pillBorder: '#2DD4BF',
    icon: <Activity className="w-3.5 h-3.5" />,
  },
  'proj-3': {
    // Hoop Navigation Flight Rig - Aerial
    color: '#EA580C',
    bgLight: 'rgba(234, 88, 12, 0.08)',
    borderLight: 'rgba(234, 88, 12, 0.25)',
    textColor: '#C2410C',
    pillBorder: '#FB923C',
    icon: <Plane className="w-3.5 h-3.5" />,
  },
  'proj-4': {
    // Visual Pattern Classifier - AI/ML
    color: '#9333EA',
    bgLight: 'rgba(147, 51, 234, 0.08)',
    borderLight: 'rgba(147, 51, 234, 0.25)',
    textColor: '#7E22CE',
    pillBorder: '#C084FC',
    icon: <Cpu className="w-3.5 h-3.5" />,
  },
  'proj-5': {
    // Multi-Axis Articulated Arm - Robotics/Mechanics
    color: '#2563EB',
    bgLight: 'rgba(37, 99, 235, 0.08)',
    borderLight: 'rgba(37, 99, 235, 0.25)',
    textColor: '#1D4ED8',
    pillBorder: '#60A5FA',
    icon: <Wrench className="w-3.5 h-3.5" />,
  },
};

const projectSpecs: Record<string, { arch: string; takeaway: string }> = {
  'proj-1': {
    arch: 'Microcontroller-driven dual H-bridge motor driver, real-time pulse-width modulation (PWM) speed regulation, and ultrasonic echo-ranging.',
    takeaway: 'Closed-loop obstacle avoidance, reactive steering algorithms & chassis assembly.',
  },
  'proj-2': {
    arch: 'Multi-sensor I2C telemetry bus, low-power particulate matter sensing, and local buffer transmission to classroom dashboard.',
    takeaway: 'Real-world data acquisition, calibration curves, and environmental metrics analysis.',
  },
  'proj-3': {
    arch: 'Quadcopter frame with safety ducted prop guards, 6-DOF IMU sensor fusion, and tethered altitude hold calibration.',
    takeaway: 'Aerodynamic lift principles, PID stabilization loops & safe indoor arena piloting.',
  },
  'proj-4': {
    arch: 'On-device lightweight convolutional neural inference, optical feature detection, and digital confidence scoring.',
    takeaway: 'Training dataset curation, computer vision pipelines, and automated sorting logic.',
  },
  'proj-5': {
    arch: '3-degree-of-freedom articulated arm with inverse kinematics solver, high-torque servo linkages, and magnetic gripper.',
    takeaway: 'Joint coordinate transformations, mechanical gear reduction & repeatable trajectory planning.',
  },
};

const projectMilestones: Record<string, string> = {
  'proj-1': 'Autonomous obstacle-navigating rover with real-time sonar echo avoidance',
  'proj-2': 'Live telemetry environmental station plotting air quality & temperature metrics',
  'proj-3': 'Indoor tethered flight rig with 6-DOF IMU stabilization and altitude control',
  'proj-4': 'On-device vision model classifying classroom recyclables with confidence scoring',
  'proj-5': '3-DOF precision robotic arm executing automated inverse kinematics sorting',
};

export const ProjectShowcaseSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const projects = siteConfig.showcase.projects;
  const currentProject = projects[activeProjectIndex] || projects[0];

  const currentMeta = PROJECT_META[currentProject.id] || PROJECT_META['proj-1'];

  // Handle auto-advance tabs every 6.5 seconds (in requested 5-8s range)
  useEffect(() => {
    if (selectedProject !== null || projects.length <= 1) return;
    const timer = setInterval(() => {
      setActiveProjectIndex((prev) => (prev + 1) % projects.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [selectedProject, projects.length]);

  const handleScrollToNext = () => {
    window.dispatchEvent(new CustomEvent('go-to-slide', { detail: 8 }));
  };

  return (
    <ChapterShell
      id="showcase"
      chapterNumber="08"
      theme="light"
      fullBleed={true}
      className="relative w-full min-h-[100svh] h-auto overflow-visible bg-[#FAF6EE] flex flex-col lg:items-center lg:justify-center select-none"
    >
      {/* Viewport Container */}
      <div
        ref={containerRef}
        className="relative w-full h-auto min-h-[calc(100svh-var(--header-h,64px))] flex-1 flex flex-col justify-between items-center pt-[calc(var(--header-h,64px)+8px)] pb-8 lg:pb-3 px-3 sm:px-5 lg:px-6 lg:pr-14 xl:px-8 xl:pr-14 box-border select-none z-10 max-w-[1440px] mx-auto overflow-visible"
      >
        {/* Main Inset Grand White Card Container */}
        <div className="relative w-full h-auto min-h-0 flex-1 lg:my-auto bg-white rounded-2xl sm:rounded-3xl shadow-[0_16px_50px_rgba(0,0,0,0.04)] border border-slate-200/80 p-3 sm:p-4 lg:p-4 flex flex-col justify-between box-border gap-2 overflow-visible">

          {/* Top Header: Eyebrow with gold accent & Headline */}
          <div className="flex-none text-center">
            <div className="flex items-center justify-center gap-2 mb-0.5">
              <span className="h-[1px] w-6 sm:w-10 bg-gradient-to-r from-transparent to-[#b45309]" />
              <span className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.24em] text-[#b45309]">
                {siteConfig.showcase.eyebrow}
              </span>
              <span className="h-[1px] w-6 sm:w-10 bg-gradient-to-l from-transparent to-[#b45309]" />
            </div>

            <h2 className="font-serif text-xl sm:text-2xl lg:text-[28px] xl:text-[32px] font-bold leading-tight tracking-tight text-[#0F172A] text-center mb-0.5">
              {siteConfig.showcase.headline}
            </h2>

            <p className="font-sans text-[11.5px] sm:text-[12.5px] text-slate-600 leading-snug max-w-2xl mx-auto text-center font-normal mb-1 sm:mb-1.5">
              Tangible student capstones engineered across robotics, autonomous flight, computer vision, and physical AI.
            </p>

            {/* ─── Sleek Project Switcher Tabs (All 5 Projects, Single Row on Desktop) ─── */}
            <div className="flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap py-1 w-full max-w-5xl xl:max-w-6xl mx-auto">
              {projects.map((proj, idx) => {
                const isActive = activeProjectIndex === idx;
                const meta = PROJECT_META[proj.id] || PROJECT_META['proj-1'];

                return (
                  <button
                    key={proj.id}
                    onClick={() => setActiveProjectIndex(idx)}
                    className={`group relative px-3 sm:px-3.5 py-1.5 rounded-xl border text-[11px] sm:text-[11.5px] font-semibold tracking-tight transition-all cursor-pointer flex items-center gap-2 shrink-0 ${
                      isActive
                        ? 'bg-gradient-to-r from-[#092554] to-[#0D3370] text-white shadow-sm border-[#092554] font-bold'
                        : 'bg-[#F4F8FF]/80 border-slate-200/90 text-slate-600 hover:text-[#0F172A] hover:bg-white hover:border-slate-300'
                    }`}
                  >
                    <span
                      style={{ color: isActive ? meta.pillBorder : meta.color }}
                      className="shrink-0 transition-transform group-hover:scale-110"
                    >
                      {meta.icon}
                    </span>
                    <span className="whitespace-nowrap">{proj.name}</span>
                    {isActive && (
                      <span
                        style={{ backgroundColor: meta.pillBorder }}
                        className="absolute -bottom-[1px] left-3 right-3 h-[2.5px] rounded-full"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ─── Active Project Presentation Box (Expanded 12-Column Grid, Perfect Vertical Fill) ─── */}
          <div
            style={{
              borderColor: currentMeta.borderLight,
              background: `linear-gradient(135deg, #FFFFFF 0%, ${currentMeta.bgLight} 100%)`,
            }}
            className="relative flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 lg:gap-5 items-stretch border-2 rounded-xl sm:rounded-2xl p-3.5 sm:p-4 lg:p-5 shadow-xs transition-all duration-500 overflow-visible lg:overflow-hidden"
          >
            {/* Ambient Background Corner Glow */}
            <div
              style={{ backgroundColor: currentMeta.color }}
              className="absolute top-0 right-0 w-48 h-48 rounded-full blur-3xl opacity-10 pointer-events-none"
            />

            {/* Left Column (Span 7 of 12 on Desktop): Rich Narrative & Specification Cards */}
            <div className="lg:col-span-7 xl:col-span-8 z-10 flex flex-col justify-between h-full min-h-0 gap-2 sm:gap-2.5">
              {/* Top Details */}
              <div className="flex-none">
                {/* 1. Header Badges: Domain Pill + Grade + Student Defense Tag */}
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span
                    style={{
                      backgroundColor: currentMeta.bgLight,
                      borderColor: currentMeta.borderLight,
                      color: currentMeta.textColor,
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full border text-[10px] sm:text-[10.5px] font-mono font-bold uppercase tracking-wider shadow-2xs"
                  >
                    {currentMeta.icon}
                    <span>{currentProject.domain}</span>
                  </span>

                  <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 font-mono text-[9.5px] sm:text-[10px] font-bold border border-slate-200/80">
                    {currentProject.grade} Capstone
                  </span>
                </div>

                {/* 2. Project Title & Accent Bar */}
                <h3 className="font-serif text-xl sm:text-2xl lg:text-[26px] font-bold text-[#0F172A] leading-tight mb-1">
                  {currentProject.name}
                </h3>
                <div className="w-14 h-1 bg-gradient-to-r from-[#0284C7] to-[#F97316] rounded-full mb-1.5" />

                {/* 3. Summary Description */}
                <p className="font-sans text-[12px] sm:text-[12.5px] text-slate-600 leading-snug font-normal max-w-2xl">
                  {currentProject.summary}
                </p>

              </div>

              {/* 5. Dual Architecture & Student Mastery Specification Cards */}
              {(() => {
                const spec = projectSpecs[currentProject.id];
                if (!spec) return null;
                return (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 my-auto flex-none items-stretch">
                    {/* Architecture Card */}
                    <div className="p-3 sm:p-3.5 rounded-xl bg-gradient-to-br from-[#EFF6FF] to-white border border-sky-200/80 border-l-[4px] border-l-[#0284C7] shadow-2xs flex flex-col justify-center">
                      <div className="flex items-center gap-1.5 font-mono text-[9.5px] sm:text-[10px] uppercase tracking-wider font-extrabold text-[#0284C7] mb-1">
                        <Cpu className="w-3.5 h-3.5 shrink-0" />
                        <span>Architecture &amp; Hardware</span>
                      </div>
                      <p className="font-sans text-[11px] sm:text-[11.5px] text-slate-700 leading-relaxed font-normal">
                        {spec.arch}
                      </p>
                    </div>

                    {/* Student Mastery Card */}
                    <div className="p-3 sm:p-3.5 rounded-xl bg-gradient-to-br from-[#FFF7ED] to-white border border-orange-200/80 border-l-[4px] border-l-[#F97316] shadow-2xs flex flex-col justify-center">
                      <div className="flex items-center gap-1.5 font-mono text-[9.5px] sm:text-[10px] uppercase tracking-wider font-extrabold text-[#EA580C] mb-1">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span>Student Mastery &amp; Defense</span>
                      </div>
                      <p className="font-sans text-[11px] sm:text-[11.5px] text-slate-700 leading-relaxed font-normal">
                        {spec.takeaway}
                      </p>
                    </div>
                  </div>
                );
              })()}

              {/* 5b & 6. Combined Capstone Milestone + Royal-Navy Inspect CTA Row */}
              <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 flex-none">
                <div className="flex-1 px-3.5 py-2 rounded-xl bg-[#FFF7ED] border border-orange-200/90 flex items-center gap-2 min-w-0">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#F97316] shrink-0" />
                  <span className="font-mono text-[9px] sm:text-[9.5px] uppercase font-extrabold text-[#C2410C] shrink-0">
                    Milestone:
                  </span>
                  <span className="font-sans text-[11px] sm:text-[11.5px] font-bold text-[#9A3412] truncate">
                    {projectMilestones[currentProject.id] || 'Verified Working Hardware Prototype'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(currentProject)}
                  className="group inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#092554] to-[#0D3370] hover:brightness-110 text-white font-mono text-[10px] sm:text-[10.5px] font-bold uppercase tracking-wider transition-all shadow-sm cursor-pointer active:scale-95 shrink-0"
                >
                  <span>Inspect Build</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-[#FFCA64]" />
                </button>
              </div>
            </div>

            {/* Right Column (Span 5 of 12 on Desktop; order-first on Mobile so visuals sit above fold) */}
            <div className="order-first lg:order-none lg:col-span-5 xl:col-span-4 h-64 sm:h-72 lg:h-full min-h-[240px] lg:min-h-0 relative">
              <div
                aria-hidden="true"
                className="hidden lg:block absolute -left-1.5 -top-1 bottom-1 right-1 rounded-tl-[56px] rounded-tr-2xl rounded-b-2xl bg-gradient-to-b from-[#F97316] to-[#EA580C]"
              />
              <div
                onClick={() => setSelectedProject(currentProject)}
                className="relative h-full w-full rounded-2xl lg:rounded-tl-[52px] overflow-hidden border-[3px] border-white bg-[#091833] shadow-md group cursor-pointer transition-all hover:shadow-xl flex flex-col justify-between"
              >
                <img
                  src={currentProject.image}
                  alt={currentProject.name}
                  className="absolute inset-0 w-full h-full object-cover object-[center_35%] filter saturate-[0.95] contrast-[1.04] group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071633]/92 via-[#092554]/20 to-transparent pointer-events-none" />

                {/* Maximize Icon Pill */}
                <div className="relative z-10 self-end m-3 p-1.5 bg-black/55 hover:bg-black/80 backdrop-blur-xs rounded-full text-white/90 group-hover:text-white group-hover:scale-110 transition-all border border-white/25 shadow-xs">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>

                {/* Bottom Label Overlay */}
                <div className="relative z-10 p-3.5 sm:p-4 text-white">
                  <span
                    style={{ color: currentMeta.pillBorder }}
                    className="font-mono text-[9px] uppercase tracking-wider block font-bold leading-tight mb-0.5"
                  >
                    Student Portfolio Showcase
                  </span>
                  <span className="font-serif text-[16px] sm:text-[17px] font-bold leading-tight text-white block">
                    {currentProject.name}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ─── Bottom Trailing Navigation Bar ─── */}
          <div className="editorial-reveal flex-none pt-2 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2.5">
            {/* 3 Tinted Metric Tags */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FFF7ED] border border-orange-200/80 text-[10.5px] sm:text-[11px] font-sans font-medium text-slate-700">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
                <span className="font-bold text-[#0F172A]">Physical AI &amp; Robotics</span> Hardware Ready
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#EFF6FF] border border-sky-200/80 text-[10.5px] sm:text-[11px] font-sans font-medium text-slate-700">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />
                <span className="font-bold text-[#0F172A]">100% Real Code</span> &amp; Circuit Telemetry
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#ECFDF5] border border-emerald-200/80 text-[10.5px] sm:text-[11px] font-sans font-medium text-slate-700">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                <span className="font-bold text-[#0F172A]">Annual Exhibition</span> Capstone Defense
              </div>
            </div>

            {/* Next Action Button */}
            <button
              type="button"
              onClick={handleScrollToNext}
              className="group inline-flex items-center gap-1.5 text-[10.5px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-[#0F172A] hover:text-[#EA580C] transition-colors ml-auto shrink-0 cursor-pointer pt-1 sm:pt-0"
            >
              <span>Next: 08 STEM Lab Infrastructure</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1 text-[#EA580C]" />
            </button>
          </div>

        </div>
      </div>

      {/* Full-Screen Project Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-3xl bg-white border border-black/15 shadow-2xl rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Image */}
            <div className="relative aspect-[16/9] w-full bg-black/10 overflow-hidden">
              <img
                src={selectedProject.image}
                alt={selectedProject.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project modal"
                className="absolute top-3 right-3 p-2 bg-black/60 hover:bg-black/90 text-white rounded-full transition-all border border-white/20 cursor-pointer shadow-md"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="absolute bottom-3.5 left-4 right-4 text-white">
                <span className="font-mono text-xs uppercase tracking-wider block font-bold text-[#FDBA74] mb-0.5">
                  {selectedProject.domain}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold leading-tight">
                  {selectedProject.name}
                </h3>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-6">
              <p className="font-sans text-xs sm:text-sm text-[#475569] leading-relaxed mb-4">
                {selectedProject.summary}
              </p>

            </div>
          </div>
        </div>
      )}
    </ChapterShell>
  );
};

export default ProjectShowcaseSection;
