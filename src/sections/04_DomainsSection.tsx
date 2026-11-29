import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import {
  ShieldCheck,
  X,
  Puzzle,
  Ruler,
  Triangle,
  BarChart2,
  Code2,
  Check,
  Plane,
  ChevronLeft,
  ChevronRight,
  Wrench,
  TrendingUp,
  GraduationCap,
  Cpu,
  Laptop,
  Camera,
  Database,
  BookOpen,
  Search,
  Sliders,
  Wind,
  GitBranch,
  ArrowRight,
  FlaskConical,
  Pencil,
  Layers,
  Activity,
  Filter,
} from 'lucide-react';
import { ChapterShell } from '../components/ChapterShell';
import { siteConfig } from '../config/content.config';

export interface WhatStudentDoes {
  title: string;
  desc: string;
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
  visual: React.ReactNode;
}

export interface WorkflowStep {
  num: string;
  title: string;
  desc?: string;
  icon: React.ReactNode;
}

export interface DomainWorkflow {
  badgeTitle: string;
  subtitle: string;
  steps: WorkflowStep[];
}

interface DomainData {
  id: string;
  slideId: string;
  chapter: string;
  domainNumber: string;
  name: string;
  tag: string;
  description: string;
  borderColor: string;
  accentColor: string;
  barColor: string;
  bgGradient: string;
  waveColor: string;
  checkBg: string;
  checkColor: string;
  tagColor: string;
  tagBg: string;
  specialCallout?: {
    icon: React.ReactNode;
    text: string;
    bg: string;
    border: string;
    color: string;
  };
  slideNumber: string;
  items: string[];
  metrics: { value: string; label: string }[];
  pillars: { num: string; title: string; desc: string }[];
  badgeNote?: string;
  image: string;
  video?: string;
  imageCaption: string;
  imageSubcaption: string;
  imageTag: string;
  modalHeadline: React.ReactNode;
  tagline: string;
  whatStudentsDo: WhatStudentDoes[];
  workflow: DomainWorkflow;
}

// Custom vector line-art icons matching Image 1
const RoboticArmVector: React.FC = () => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    stroke="#0284C7"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-12 h-12 shrink-0 drop-shadow-xs"
  >
    <path d="M12 40h24" />
    <path d="M16 40v-4h16v4" />
    <path d="M24 36v-6" />
    <circle cx="24" cy="30" r="3" fill="#E0F2FE" />
    <path d="M22 28l-8-12" />
    <circle cx="14" cy="16" r="3" fill="#E0F2FE" />
    <path d="M16 14l12-6" />
    <circle cx="28" cy="8" r="2.5" fill="#E0F2FE" />
    <path d="M30 6l4-2m-2 6l4 2" />
  </svg>
);

const AIChipVector: React.FC = () => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    stroke="#9333EA"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-12 h-12 shrink-0 drop-shadow-xs"
  >
    <rect x="14" y="14" width="20" height="20" rx="4" fill="#F3E8FF" />
    <text x="24" y="27" textAnchor="middle" fill="#9333EA" fontSize="11" fontWeight="bold" fontFamily="sans-serif">
      AI
    </text>
    <path d="M24 6v8M24 34v8M6 24h8M34 24h8" />
    <circle cx="24" cy="6" r="2" fill="#C084FC" />
    <circle cx="24" cy="42" r="2" fill="#C084FC" />
    <circle cx="6" cy="24" r="2" fill="#C084FC" />
    <circle cx="42" cy="24" r="2" fill="#C084FC" />
    <circle cx="12" cy="12" r="1.5" fill="#C084FC" />
    <circle cx="36" cy="12" r="1.5" fill="#C084FC" />
    <circle cx="12" cy="36" r="1.5" fill="#C084FC" />
    <circle cx="36" cy="36" r="1.5" fill="#C084FC" />
    <path d="M14 14l-2-2m22 2l2-2m-2 22l2 2m-22-2l-2 2" />
  </svg>
);

const DataChartVector: React.FC = () => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    stroke="#EA580C"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-12 h-12 shrink-0 drop-shadow-xs"
  >
    <rect x="10" y="26" width="6" height="14" rx="1.5" fill="#FFEDD5" />
    <rect x="21" y="18" width="6" height="22" rx="1.5" fill="#FED7AA" />
    <rect x="32" y="10" width="6" height="30" rx="1.5" fill="#FDBA74" />
    <path d="M8 20l12-8 10 6 10-10" stroke="#C2410C" strokeWidth="2.5" />
    <circle cx="40" cy="8" r="2.5" fill="#EA580C" stroke="#EA580C" />
  </svg>
);

const AerialDroneVector: React.FC = () => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    stroke="#16A34A"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-12 h-12 shrink-0 drop-shadow-xs"
  >
    <rect x="18" y="21" width="12" height="7" rx="3.5" fill="#DCFCE7" />
    <circle cx="24" cy="24.5" r="1.5" fill="#16A34A" />
    <path d="M19 22L12 16" />
    <path d="M29 22L36 16" />
    <path d="M19 27L12 33" />
    <path d="M29 27L36 33" />
    <ellipse cx="12" cy="16" rx="5.5" ry="1.5" fill="#86EFAC" />
    <ellipse cx="36" cy="16" rx="5.5" ry="1.5" fill="#86EFAC" />
    <ellipse cx="12" cy="33" rx="5.5" ry="1.5" fill="#86EFAC" />
    <ellipse cx="36" cy="33" rx="5.5" ry="1.5" fill="#86EFAC" />
    <path d="M21 28v4m6-4v4m-8 4h10" />
  </svg>
);

// 12 Dedicated High-Fidelity SVG Illustrations for Domain Modals (Matching User References)
const RoboticsBreadboardVisual: React.FC = () => (
  <svg viewBox="0 0 160 76" fill="none" className="w-full h-full drop-shadow-2xs">
    <rect x="8" y="10" width="144" height="56" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
    <rect x="14" y="16" width="132" height="44" rx="4" fill="#FFFFFF" />
    {Array.from({ length: 12 }).map((_, col) => (
      <React.Fragment key={col}>
        <circle cx={24 + col * 10} cy="24" r="1.2" fill="#94A3B8" />
        <circle cx={24 + col * 10} cy="30" r="1.2" fill="#94A3B8" />
        <circle cx={24 + col * 10} cy="46" r="1.2" fill="#94A3B8" />
        <circle cx={24 + col * 10} cy="52" r="1.2" fill="#94A3B8" />
      </React.Fragment>
    ))}
    <rect x="58" y="24" width="44" height="28" rx="3" fill="#0284C7" stroke="#0369A1" strokeWidth="1" />
    <rect x="66" y="30" width="28" height="16" rx="2" fill="#0F172A" />
    <circle cx="62" cy="28" r="1.5" fill="#38BDF8" />
    <path d="M34 24 Q50 6 70 24" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" fill="none" />
    <path d="M44 30 Q60 58 84 52" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" fill="none" />
    <path d="M124 24 Q106 6 86 24" stroke="#10B981" strokeWidth="2" strokeLinecap="round" fill="none" />
    <path d="M114 52 Q95 64 74 52" stroke="#6366F1" strokeWidth="2" strokeLinecap="round" fill="none" />
  </svg>
);

const RoboticsCodeVisual: React.FC = () => (
  <svg viewBox="0 0 160 76" fill="none" className="w-full h-full drop-shadow-2xs">
    <rect x="24" y="6" width="112" height="54" rx="5" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />
    <rect x="27" y="9" width="106" height="48" rx="3" fill="#1E293B" />
    <rect x="27" y="9" width="106" height="8" fill="#0F172A" />
    <circle cx="33" cy="13" r="1.5" fill="#EF4444" />
    <circle cx="38" cy="13" r="1.5" fill="#F59E0B" />
    <circle cx="43" cy="13" r="1.5" fill="#10B981" />
    <rect x="33" y="21" width="22" height="2.5" rx="1" fill="#38BDF8" />
    <rect x="58" y="21" width="34" height="2.5" rx="1" fill="#F43F5E" />
    <rect x="33" y="27" width="46" height="2.5" rx="1" fill="#A855F7" />
    <rect x="82" y="27" width="24" height="2.5" rx="1" fill="#10B981" />
    <rect x="40" y="33" width="30" height="2.5" rx="1" fill="#FBBF24" />
    <rect x="73" y="33" width="40" height="2.5" rx="1" fill="#38BDF8" />
    <rect x="40" y="39" width="55" height="2.5" rx="1" fill="#94A3B8" />
    <rect x="33" y="45" width="28" height="2.5" rx="1" fill="#10B981" />
    <path d="M14 60h132l-8 7H22l-8-7z" fill="#94A3B8" stroke="#64748B" strokeWidth="1" />
    <rect x="68" y="61" width="24" height="2" rx="1" fill="#CBD5E1" />
  </svg>
);

const RoboticsCarVisual: React.FC = () => (
  <svg viewBox="0 0 160 76" fill="none" className="w-full h-full drop-shadow-2xs">
    <rect x="46" y="20" width="68" height="36" rx="6" fill="#0284C7" stroke="#0369A1" strokeWidth="1.5" />
    <rect x="52" y="24" width="56" height="28" rx="4" fill="#0F172A" />
    <circle cx="68" cy="14" r="8" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
    <circle cx="68" cy="14" r="4.5" fill="#0F172A" />
    <circle cx="92" cy="14" r="8" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
    <circle cx="92" cy="14" r="4.5" fill="#0F172A" />
    <rect x="68" y="29" width="24" height="18" rx="3" fill="#1E293B" stroke="#38BDF8" strokeWidth="1" />
    <circle cx="80" cy="38" r="3" fill="#EA580C" />
    <rect x="30" y="16" width="12" height="18" rx="3" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.5" />
    <rect x="30" y="42" width="12" height="18" rx="3" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.5" />
    <rect x="118" y="16" width="12" height="18" rx="3" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.5" />
    <rect x="118" y="42" width="12" height="18" rx="3" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.5" />
  </svg>
);

const AITrainingVisual: React.FC = () => (
  <svg viewBox="0 0 160 76" fill="none" className="w-full h-full drop-shadow-2xs">
    <rect x="12" y="10" width="136" height="56" rx="6" fill="#FAF5FF" stroke="#E9D5FF" strokeWidth="1" />
    <line x1="38" y1="24" x2="80" y2="20" stroke="#C084FC" strokeWidth="1.2" />
    <line x1="38" y1="24" x2="80" y2="38" stroke="#C084FC" strokeWidth="1.2" />
    <line x1="38" y1="38" x2="80" y2="20" stroke="#C084FC" strokeWidth="1.2" />
    <line x1="38" y1="38" x2="80" y2="38" stroke="#C084FC" strokeWidth="1.2" />
    <line x1="38" y1="52" x2="80" y2="38" stroke="#C084FC" strokeWidth="1.2" />
    <line x1="38" y1="52" x2="80" y2="56" stroke="#C084FC" strokeWidth="1.2" />
    <line x1="80" y1="20" x2="122" y2="38" stroke="#9333EA" strokeWidth="1.5" />
    <line x1="80" y1="38" x2="122" y2="38" stroke="#9333EA" strokeWidth="1.5" />
    <line x1="80" y1="56" x2="122" y2="38" stroke="#9333EA" strokeWidth="1.5" />
    <circle cx="38" cy="24" r="5" fill="#A855F7" />
    <circle cx="38" cy="38" r="5" fill="#A855F7" />
    <circle cx="38" cy="52" r="5" fill="#A855F7" />
    <circle cx="80" cy="20" r="5.5" fill="#9333EA" />
    <circle cx="80" cy="38" r="5.5" fill="#9333EA" />
    <circle cx="80" cy="56" r="5.5" fill="#9333EA" />
    <circle cx="122" cy="38" r="7" fill="#7E22CE" stroke="#F3E8FF" strokeWidth="2" />
    <rect x="88" y="14" width="54" height="15" rx="4" fill="#0F172A" />
    <text x="115" y="24.5" textAnchor="middle" fill="#34D399" fontSize="8" fontWeight="bold" fontFamily="monospace">98.4% Acc</text>
  </svg>
);

const AICameraVisual: React.FC = () => (
  <svg viewBox="0 0 160 76" fill="none" className="w-full h-full drop-shadow-2xs">
    <rect x="18" y="10" width="124" height="56" rx="6" fill="#0F172A" stroke="#334155" strokeWidth="1.2" />
    <rect x="44" y="20" width="60" height="36" rx="2" stroke="#22C55E" strokeWidth="1.8" strokeDasharray="4 2" fill="#22C55E" fillOpacity="0.1" />
    <path d="M41 24v-7h7m52 0h7v7m0 28v7h-7m-52 0h-7v-7" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
    <circle cx="74" cy="38" r="2.5" fill="#EF4444" />
    <rect x="44" y="13" width="52" height="9" rx="2" fill="#22C55E" />
    <text x="70" y="20" textAnchor="middle" fill="#0F172A" fontSize="7" fontWeight="bold" fontFamily="sans-serif">OBJECT [99%]</text>
  </svg>
);

const AIEthicsVisual: React.FC = () => (
  <svg viewBox="0 0 160 76" fill="none" className="w-full h-full drop-shadow-2xs">
    <rect x="16" y="10" width="128" height="56" rx="6" fill="#F0FDF4" stroke="#BBF7D0" strokeWidth="1" />
    <path d="M80 18l24 9v14c0 14-10 22-24 25-14-3-24-11-24-25V27l24-9z" fill="#16A34A" stroke="#15803D" strokeWidth="1.5" />
    <path d="M72 38l6 6 12-12" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M36 28h16M44 28v14M38 42h12" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M108 28h16M116 28v14M110 42h12" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const DataStreamVisual: React.FC = () => (
  <svg viewBox="0 0 160 76" fill="none" className="w-full h-full drop-shadow-2xs">
    <rect x="16" y="10" width="128" height="56" rx="6" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="1" />
    <g transform="translate(32, 16)">
      <ellipse cx="16" cy="7" rx="15" ry="6" fill="#3B82F6" />
      <path d="M1 7v10c0 3.3 6.7 6 15 6s15-2.7 15-6V7" fill="#2563EB" />
      <path d="M1 17v10c0 3.3 6.7 6 15 6s15-2.7 15-6V17" fill="#1D4ED8" />
      <ellipse cx="16" cy="7" rx="15" ry="6" stroke="#93C5FD" strokeWidth="1" fill="none" />
      <ellipse cx="16" cy="17" rx="15" ry="6" stroke="#93C5FD" strokeWidth="1" fill="none" />
      <ellipse cx="16" cy="27" rx="15" ry="6" stroke="#93C5FD" strokeWidth="1" fill="none" />
    </g>
    <path d="M72 38c10-14 16 14 26 0s16 14 26 0" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="98" cy="38" r="3" fill="#EF4444" />
    <circle cx="124" cy="38" r="3" fill="#10B981" />
    <rect x="74" y="14" width="46" height="11" rx="3" fill="#0284C7" />
    <text x="97" y="22.5" textAnchor="middle" fill="#FFFFFF" fontSize="7" fontWeight="bold" fontFamily="monospace">100Hz TELEM</text>
  </svg>
);

const DataVarianceVisual: React.FC = () => (
  <svg viewBox="0 0 160 76" fill="none" className="w-full h-full drop-shadow-2xs">
    <rect x="16" y="10" width="128" height="56" rx="6" fill="#FFF7ED" stroke="#FED7AA" strokeWidth="1" />
    <rect x="34" y="46" width="8" height="14" rx="1" fill="#FDBA74" />
    <rect x="46" y="36" width="8" height="24" rx="1" fill="#FB923C" />
    <rect x="58" y="24" width="8" height="36" rx="1" fill="#EA580C" />
    <rect x="70" y="28" width="8" height="32" rx="1" fill="#EA580C" />
    <rect x="82" y="38" width="8" height="22" rx="1" fill="#FB923C" />
    <rect x="94" y="48" width="8" height="12" rx="1" fill="#FDBA74" />
    <rect x="106" y="20" width="8" height="40" rx="1" fill="#EF4444" />
    <path d="M30 54 Q64 12 118 54" stroke="#C2410C" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="3 2" />
    <circle cx="110" cy="20" r="3" fill="#EF4444" />
    <rect x="100" y="8" width="42" height="10" rx="2" fill="#EF4444" />
    <text x="121" y="15.5" textAnchor="middle" fill="#FFFFFF" fontSize="6.5" fontWeight="bold" fontFamily="sans-serif">ANOMALY 3σ</text>
  </svg>
);

const DataDashboardVisual: React.FC = () => (
  <svg viewBox="0 0 160 76" fill="none" className="w-full h-full drop-shadow-2xs">
    <rect x="16" y="8" width="128" height="60" rx="6" fill="#0F172A" stroke="#334155" strokeWidth="1.2" />
    <rect x="22" y="14" width="60" height="28" rx="3" fill="#1E293B" />
    <path d="M26 36l12-10 14 6 16-14 8 4" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
    <rect x="86" y="14" width="52" height="28" rx="3" fill="#1E293B" />
    <path d="M96 36 A16 16 0 0 1 128 36" stroke="#475569" strokeWidth="4" strokeLinecap="round" fill="none" />
    <path d="M96 36 A16 16 0 0 1 120 23" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" fill="none" />
    <rect x="22" y="46" width="36" height="16" rx="2" fill="#1E293B" />
    <text x="40" y="57" textAnchor="middle" fill="#34D399" fontSize="8" fontWeight="bold" fontFamily="monospace">94.8%</text>
    <rect x="62" y="46" width="76" height="16" rx="2" fill="#1E293B" />
    <rect x="66" y="52" width="48" height="4" rx="2" fill="#A855F7" />
  </svg>
);

const AirfoilLiftVisual: React.FC = () => (
  <svg viewBox="0 0 160 76" fill="none" className="w-full h-full drop-shadow-2xs">
    <rect x="12" y="8" width="136" height="60" rx="6" fill="#F0FDF4" stroke="#DCFCE7" strokeWidth="1" />
    <path d="M16 22 C40 10 90 10 140 22" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="3 2" />
    <path d="M16 28 C45 14 85 14 140 30" stroke="#0284C7" strokeWidth="1.8" />
    <path d="M16 54 C50 56 90 56 140 50" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="3 2" />
    <path d="M30 42 C40 24 100 24 130 42 C100 44 50 46 30 42 Z" fill="#E2E8F0" stroke="#475569" strokeWidth="2" />
    <path d="M80 34V12m-4 5l4-5 4 5" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <text x="96" y="18" fill="#EA580C" fontSize="10" fontWeight="bold" fontFamily="sans-serif">Lift ↑</text>
  </svg>
);

const DroneObstacleVisual: React.FC = () => (
  <svg viewBox="0 0 160 76" fill="none" className="w-full h-full drop-shadow-2xs">
    <rect x="12" y="8" width="136" height="60" rx="6" fill="#F0FDF4" stroke="#DCFCE7" strokeWidth="1" />
    <path d="M30 46 Q65 14 105 38 T138 28" stroke="#0F172A" strokeWidth="1.8" strokeDasharray="4 3" fill="none" />
    <g transform="translate(68, 14)">
      <rect x="6" y="6" width="10" height="7" rx="3" fill="#15803D" />
      <path d="M3 4l16 11m0-11L3 15" stroke="#0F172A" strokeWidth="1.5" />
      <circle cx="3" cy="4" r="2.5" fill="#22C55E" />
      <circle cx="19" cy="4" r="2.5" fill="#22C55E" />
      <circle cx="3" cy="15" r="2.5" fill="#22C55E" />
      <circle cx="19" cy="15" r="2.5" fill="#22C55E" />
    </g>
    <g transform="translate(45, 36)">
      <polygon points="6,2 12,18 0,18" fill="#F97316" stroke="#C2410C" strokeWidth="1" />
      <rect x="2" y="8" width="8" height="3" fill="#FFFFFF" />
    </g>
    <g transform="translate(100, 42)">
      <polygon points="6,2 12,18 0,18" fill="#F97316" stroke="#C2410C" strokeWidth="1" />
      <rect x="2" y="8" width="8" height="3" fill="#FFFFFF" />
    </g>
    <path d="M136 20c-3 0-5 2-5 5 0 4 5 9 5 9s5-5 5-9c0-3-2-5-5-5z" fill="#22C55E" stroke="#15803D" strokeWidth="1" />
    <circle cx="136" cy="24" r="1.5" fill="#FFFFFF" />
  </svg>
);

const DroneTelemetryVisual: React.FC = () => (
  <svg viewBox="0 0 160 76" fill="none" className="w-full h-full drop-shadow-2xs">
    <rect x="24" y="8" width="112" height="52" rx="5" fill="#0F172A" stroke="#334155" strokeWidth="1.2" />
    <rect x="27" y="11" width="106" height="46" rx="3" fill="#1E293B" />
    <path d="M30 36h12l6-14 8 26 8-16 6 8 8-4h20" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <g transform="translate(106, 32)">
      <circle cx="12" cy="12" r="9" fill="#64748B" stroke="#94A3B8" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4" fill="#1E293B" />
      {Array.from({ length: 6 }).map((_, i) => (
        <rect
          key={i}
          x="10.5"
          y="1"
          width="3"
          height="4"
          rx="1"
          fill="#94A3B8"
          transform={`rotate(${i * 60} 12 12)`}
        />
      ))}
    </g>
    <path d="M16 60h128l-8 7H24l-8-7z" fill="#94A3B8" stroke="#64748B" strokeWidth="1" />
  </svg>
);

const DOMAINS: DomainData[] = [
  {
    id: 'robotics',
    slideId: 'slide-4',
    chapter: '04',
    domainNumber: 'Robotics & Automation',
    name: 'Robotics & Automation',
    tag: 'PHYSICAL COMPUTING',
    description: 'Electronics, sensors, control systems, programming, and mechanical engineering come together to help students understand how intelligent machines work.',
    borderColor: 'border-[#38BDF8]',
    accentColor: '#0284C7',
    barColor: '#0284C7',
    bgGradient: 'bg-gradient-to-b from-[#F0F9FF] to-white',
    waveColor: 'from-[#E0F2FE]/40 via-[#F0F9FF]/20 to-transparent',
    checkBg: 'bg-[#0284C7]',
    checkColor: 'text-white',
    tagColor: 'text-[#0284C7]',
    tagBg: 'bg-sky-100 text-[#0369A1]',
    specialCallout: {
      icon: <Wrench className="w-4 h-4 text-[#0284C7] shrink-0" />,
      text: 'Physical computing: motors, sensors & microcontrollers.',
      bg: '#F0F9FF',
      border: '#BAE6FD',
      color: '#0369A1',
    },
    slideNumber: '01',
    items: [
      'Assemble and wire physical robotics kits.',
      'Program autonomous sensor reaction loops.',
      'Test, debug, and optimize mechanical code.',
    ],
    metrics: [
      { value: 'DESIGN', label: 'Circuits & CAD' },
      { value: 'BUILD', label: 'Sensors & Motors' },
      { value: 'CODE', label: 'Embedded Logic' },
      { value: 'TEST', label: 'Diagnostics' },
      { value: 'IMPROVE', label: 'Optimization' },
    ],
    pillars: [
      { num: '01', title: 'Electronics & Circuits', desc: 'Voltage regulation & breadboard circuits' },
      { num: '02', title: 'Sensors & Motors', desc: 'Servo control & PWM calibration' },
      { num: '03', title: 'Embedded Code', desc: 'MicroPython & hardware interrupts' },
      { num: '04', title: '3D Mechanics', desc: 'CAD spatial modeling & kinematics' },
    ],
    badgeNote: 'DESIGN → BUILD → CODE → TEST → IMPROVE',
    image: '/assets/students_robotics_assembly.webp',
    video: '/assets/Robotics_Automation.mp4',
    imageCaption: 'Robotics & Automation',
    imageSubcaption: 'Students at a build bench with a wheeled robot car',
    imageTag: 'School Lab Platform',
    modalHeadline: (
      <span>
        Build, Program and Automate <span className="text-[#EA580C]">Real-World Machines</span>
      </span>
    ),
    tagline: 'Intelligent electronics, physical computing and autonomous loops',
    whatStudentsDo: [
      {
        title: 'Assemble Physical Robotics Kits',
        desc: 'Assemble, connect, and wire robotics components, motors, sensors, and electronic circuits.',
        icon: <Wrench className="w-4 h-4 text-white" />,
        iconBg: 'bg-[#0284C7]',
        iconColor: '#FFFFFF',
        visual: <RoboticsBreadboardVisual />,
      },
      {
        title: 'Program Autonomous Systems',
        desc: 'Write programs that allow robots to respond automatically to sensor inputs and environmental changes.',
        icon: <Code2 className="w-4 h-4 text-white" />,
        iconBg: 'bg-[#9333EA]',
        iconColor: '#FFFFFF',
        visual: <RoboticsCodeVisual />,
      },
      {
        title: 'Test, Debug and Optimize',
        desc: 'Test robotic systems, identify hardware and software errors, troubleshoot circuits, and improve mechanical performance.',
        icon: <Cpu className="w-4 h-4 text-white" />,
        iconBg: 'bg-[#EA580C]',
        iconColor: '#FFFFFF',
        visual: <RoboticsCarVisual />,
      },
    ],
    workflow: {
      badgeTitle: 'THE LEARNING WORKFLOW',
      subtitle: 'A continuous engineering and problem-solving cycle.',
      steps: [
        { num: '01', title: 'DESIGN', icon: <Pencil className="w-3.5 h-3.5" /> },
        { num: '02', title: 'BUILD', icon: <Layers className="w-3.5 h-3.5" /> },
        { num: '03', title: 'CODE', icon: <Code2 className="w-3.5 h-3.5" /> },
        { num: '04', title: 'TEST', icon: <FlaskConical className="w-3.5 h-3.5" /> },
        { num: '05', title: 'IMPROVE', icon: <TrendingUp className="w-3.5 h-3.5" /> },
      ],
    },
  },
  {
    id: 'ai-ml',
    slideId: 'slide-5',
    chapter: '05',
    domainNumber: 'AI & Machine Learning',
    name: 'AI & Machine Learning',
    tag: 'COGNITIVE MODELS',
    description: 'Students explore how machines learn from data, recognize patterns, and make intelligent decisions through practical AI experiments and real-world applications.',
    borderColor: 'border-[#C084FC]',
    accentColor: '#9333EA',
    barColor: '#9333EA',
    bgGradient: 'bg-gradient-to-b from-[#FAF5FF] to-white',
    waveColor: 'from-[#F3E8FF]/40 via-[#FAF5FF]/20 to-transparent',
    checkBg: 'bg-[#9333EA]',
    checkColor: 'text-white',
    tagColor: 'text-[#9333EA]',
    tagBg: 'bg-purple-100 text-[#7E22CE]',
    specialCallout: {
      icon: <ShieldCheck className="w-4 h-4 text-[#9333EA] shrink-0" />,
      text: 'Using AI safely, fairly and responsibly.',
      bg: '#FAF5FF',
      border: '#E9D5FF',
      color: '#7E22CE',
    },
    slideNumber: '02',
    items: [
      'Train edge models with sample image sets.',
      'Real-time object & pattern recognition.',
      'Audit model bias & responsible AI ethics.',
    ],
    metrics: [
      { value: 'PERCEIVE', label: 'Data & Patterns' },
      { value: 'TRAIN', label: 'Supervised Models' },
      { value: 'EVALUATE', label: 'Accuracy & Drift' },
      { value: 'ETHICS', label: 'Safety Guardrails' },
    ],
    pillars: [
      { num: '01', title: 'Data & Patterns', desc: 'Feature engineering & classifiers' },
      { num: '02', title: 'Computer Vision', desc: 'Edge convolution & gesture tracking' },
      { num: '03', title: 'Neural Models', desc: 'Tokenization & prompt logic' },
      { num: '04', title: 'Ethics & Safety', desc: 'Bias detection & privacy boundaries' },
    ],
    badgeNote: 'UNDERSTAND → EXPLORE → APPLY → BUILD',
    image: '/assets/computer_vision_object_recognition.webp',
    video: '/assets/AI_And_ML_Learning.mp4',
    imageCaption: 'AI & Machine Learning',
    imageSubcaption: 'Students at a computer with a small camera-based project',
    imageTag: 'Neural Inference',
    modalHeadline: (
      <span>
        Explore, Train and Deploy <span className="text-[#9333EA]">Intelligent Models</span>
      </span>
    ),
    tagline: 'Intelligent systems, model concepts and responsible AI',
    whatStudentsDo: [
      {
        title: 'Train AI Models',
        desc: 'Train edge AI models using sample image datasets and understand training, prediction, and accuracy.',
        icon: <Database className="w-4 h-4 text-white" />,
        iconBg: 'bg-[#0284C7]',
        iconColor: '#FFFFFF',
        visual: <AITrainingVisual />,
      },
      {
        title: 'Real-Time Recognition',
        desc: 'Implement real-time object and pattern recognition and explore camera-based computer vision applications.',
        icon: <Camera className="w-4 h-4 text-white" />,
        iconBg: 'bg-[#9333EA]',
        iconColor: '#FFFFFF',
        visual: <AICameraVisual />,
      },
      {
        title: 'Responsible AI',
        desc: 'Examine model bias and prediction limitations and learn responsible AI practices and ethical considerations.',
        icon: <ShieldCheck className="w-4 h-4 text-white" />,
        iconBg: 'bg-[#16A34A]',
        iconColor: '#FFFFFF',
        visual: <AIEthicsVisual />,
      },
    ],
    workflow: {
      badgeTitle: 'Learning Progression',
      subtitle: 'A structured journey from cognitive concepts to practical model deployment.',
      steps: [
        { num: '01', title: 'Understand', desc: 'AI fundamentals and machine learning concepts.', icon: <BookOpen className="w-3.5 h-3.5" /> },
        { num: '02', title: 'Explore', desc: 'Datasets, patterns and computer vision.', icon: <Search className="w-3.5 h-3.5" /> },
        { num: '03', title: 'Apply', desc: 'Train and test AI models.', icon: <Code2 className="w-3.5 h-3.5" /> },
        { num: '04', title: 'Build', desc: 'Develop practical AI-powered applications.', icon: <Layers className="w-3.5 h-3.5" /> },
      ],
    },
  },
  {
    id: 'data-analytics',
    slideId: 'slide-6',
    chapter: '06',
    domainNumber: 'Data Analytics',
    name: 'Data Analytics',
    tag: 'EVIDENCE & INSIGHTS',
    description: 'Students learn how to transform raw data into meaningful information through data collection, cleaning, statistical analysis, and interactive visualisation using real-world datasets and sensor-generated data.',
    borderColor: 'border-[#FB923C]',
    accentColor: '#EA580C',
    barColor: '#EA580C',
    bgGradient: 'bg-gradient-to-b from-[#FFF7ED] to-white',
    waveColor: 'from-[#FFEDD5]/40 via-[#FFF7ED]/20 to-transparent',
    checkBg: 'bg-[#EA580C]',
    checkColor: 'text-white',
    tagColor: 'text-[#EA580C]',
    tagBg: 'bg-orange-100 text-[#C2410C]',
    specialCallout: {
      icon: <TrendingUp className="w-4 h-4 text-[#EA580C] shrink-0" />,
      text: 'Sensor telemetry: live analysis & evidence-based conclusions.',
      bg: '#FFF7ED',
      border: '#FFEDD5',
      color: '#C2410C',
    },
    slideNumber: '03',
    items: [
      'Collect live sensor telemetry & logs.',
      'Filter noise, calculate variance & anomalies.',
      'Publish interactive visual dashboards.',
    ],
    metrics: [
      { value: 'COLLECT', label: 'Raw Observations' },
      { value: 'CLEAN', label: 'Noise Filtering' },
      { value: 'ANALYSE', label: 'Trends & Variance' },
      { value: 'INSIGHT', label: 'Visual Findings' },
    ],
    pillars: [
      { num: '01', title: 'Collection', desc: 'Sensor telemetry & IMU harvest' },
      { num: '02', title: 'Analysis', desc: 'Variance & anomaly filtering' },
      { num: '03', title: 'Visualisation', desc: 'Real-time telemetry charts' },
      { num: '04', title: 'Insights', desc: 'Optimization & parameter tuning' },
    ],
    badgeNote: 'DATA → ANALYSIS → VISUALISATION → INSIGHTS',
    image: '/assets/laptop_analytics.webp',
    video: '/assets/Data_Analytics.mp4',
    imageCaption: 'Data Analytics',
    imageSubcaption: 'Students reading a chart on a screen together',
    imageTag: 'Live Telemetry',
    modalHeadline: (
      <span>
        Collect, Analyze and Visualize <span className="text-[#EA580C]">Real-World Telemetry</span>
      </span>
    ),
    tagline: 'Working with data, finding patterns and sharing insights',
    whatStudentsDo: [
      {
        title: 'Data Collection',
        desc: 'Collect live sensor telemetry and data logs, work with real-world datasets, and organise data for analysis.',
        icon: <Database className="w-4 h-4 text-white" />,
        iconBg: 'bg-[#0284C7]',
        iconColor: '#FFFFFF',
        visual: <DataStreamVisual />,
      },
      {
        title: 'Data Cleaning & Statistical Analysis',
        desc: 'Identify missing and noisy data, calculate averages, variance and key measures, and detect trends and anomalies.',
        icon: <BarChart2 className="w-4 h-4 text-white" />,
        iconBg: 'bg-[#EA580C]',
        iconColor: '#FFFFFF',
        visual: <DataVarianceVisual />,
      },
      {
        title: 'Data Visualisation & Insights',
        desc: 'Create interactive charts and dashboards, interpret patterns, and present data-driven findings.',
        icon: (
          <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
            <line x1="8" y1="21" x2="16" y2="21" />
            <line x1="12" y1="17" x2="12" y2="21" />
            <path d="M6 12l3-3 4 5 5-5" />
          </svg>
        ),
        iconBg: 'bg-[#9333EA]',
        iconColor: '#FFFFFF',
        visual: <DataDashboardVisual />,
      },
    ],
    workflow: {
      badgeTitle: 'Learning Progression',
      subtitle: 'From raw sensor collection to executive insights and visual dashboards.',
      steps: [
        { num: '01', title: 'Collect', desc: 'Gather datasets, sensor readings and logs.', icon: <Database className="w-3.5 h-3.5" /> },
        { num: '02', title: 'Clean', desc: 'Filter noise and prepare reliable datasets.', icon: <Filter className="w-3.5 h-3.5" /> },
        {
          num: '03',
          title: 'Analyse',
          desc: 'Apply statistics, identify trends and anomalies.',
          icon: (
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="5" cy="18" r="2" fill="currentColor" />
              <circle cx="12" cy="10" r="2" fill="currentColor" />
              <circle cx="19" cy="6" r="2" fill="currentColor" />
              <path d="M7 16l3.5-4.5 4 2.5 3-6" />
            </svg>
          ),
        },
        { num: '04', title: 'Visualise', desc: 'Build dashboards and communicate insights.', icon: <BarChart2 className="w-3.5 h-3.5" /> },
      ],
    },
  },
  {
    id: 'aerial-systems',
    slideId: 'slide-7',
    chapter: '07',
    domainNumber: 'Aerial Systems',
    name: 'Aerial Systems',
    tag: 'FLIGHT AERODYNAMICS',
    description: 'Explore the engineering behind aerial platforms through flight fundamentals, aerodynamics, sensor integration, and practical drone operations.',
    borderColor: 'border-[#4ADE80]',
    accentColor: '#16A34A',
    barColor: '#16A34A',
    bgGradient: 'bg-gradient-to-b from-[#F0FDF4] to-white',
    waveColor: 'from-[#DCFCE7]/40 via-[#F0FDF4]/20 to-transparent',
    checkBg: 'bg-[#16A34A]',
    checkColor: 'text-white',
    tagColor: 'text-[#16A34A]',
    tagBg: 'bg-emerald-100 text-[#15803D]',
    specialCallout: {
      icon: <Plane className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />,
      text: 'Indoor control training: flying through hoops and around low and high obstacles, with safety first.',
      bg: '#F0FDF4',
      border: '#BBF7D0',
      color: '#15803D',
    },
    slideNumber: '04',
    items: [
      'Master lift dynamics & airfoil physics.',
      'Fly precision indoor obstacle courses.',
      'Calibrate flight telemetry & PID gyros.',
    ],
    metrics: [
      { value: 'AIRFOIL', label: 'Lift & Aerodynamics' },
      { value: 'FLIGHT', label: 'Thrust & Stability' },
      { value: 'TELEMETRY', label: 'Sensor Guidance' },
      { value: 'SAFETY', label: 'Enclosed Arena' },
    ],
    pillars: [
      { num: '01', title: 'Aerodynamics & Lift', desc: 'Airfoils & quad-rotor thrust dynamics' },
      { num: '02', title: 'Stabilization', desc: 'PID balance & IMU calibration' },
      { num: '03', title: 'Waypoints', desc: '3D coordinates & autonomous paths' },
      { num: '04', title: 'Sensory Mapping', desc: 'Altitude sensing & collision avoidance' },
    ],
    badgeNote: 'PLATFORM → SENSORS → CONTROL → DATA → APPLICATIONS',
    image: '/assets/indoor_drone_flight_hoops.webp',
    video: '/assets/Aerial_Systems.mp4',
    imageCaption: 'Aerial Systems',
    imageSubcaption: 'Indoor hoop and obstacle course with a small guarded drone',
    imageTag: 'Safe Lab Protocol',
    modalHeadline: (
      <span>
        Master Flight Dynamics and <span className="text-[#16A34A]">Drone Telemetry</span>
      </span>
    ),
    tagline: 'Understanding flight, mastering aerial technology',
    whatStudentsDo: [
      {
        title: 'Understand Flight Dynamics',
        desc: 'Explore lift, thrust, drag, and weight, and understand airfoil physics and flight stability.',
        icon: (
          <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <ellipse cx="14" cy="12" rx="7" ry="3.5" />
            <line x1="2" y1="9" x2="6" y2="9" />
            <line x1="1" y1="12" x2="5" y2="12" />
            <line x1="3" y1="15" x2="7" y2="15" />
          </svg>
        ),
        iconBg: 'bg-[#0284C7]',
        iconColor: '#FFFFFF',
        visual: <AirfoilLiftVisual />,
      },
      {
        title: 'Practice Drone Piloting',
        desc: 'Fly precision indoor obstacle courses and develop controlled flight and navigation skills.',
        icon: (
          <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="6" y1="12" x2="10" y2="12" />
            <line x1="8" y1="10" x2="8" y2="14" />
            <line x1="15" y1="13" x2="15.01" y2="13" strokeWidth="2.5" />
            <line x1="18" y1="11" x2="18.01" y2="11" strokeWidth="2.5" />
            <rect x="2" y="6" width="20" height="12" rx="6" />
          </svg>
        ),
        iconBg: 'bg-[#EA580C]',
        iconColor: '#FFFFFF',
        visual: <DroneObstacleVisual />,
      },
      {
        title: 'Work with Flight Telemetry',
        desc: 'Calibrate flight sensors and gyroscopes, and understand PID-based flight stabilization and telemetry data.',
        icon: (
          <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
            <line x1="8" y1="21" x2="16" y2="21" />
            <line x1="12" y1="17" x2="12" y2="21" />
            <path d="M6 10l3 3 3-5 3 4 3-2" />
          </svg>
        ),
        iconBg: 'bg-[#9333EA]',
        iconColor: '#FFFFFF',
        visual: <DroneTelemetryVisual />,
      },
    ],
    workflow: {
      badgeTitle: 'Learning Progression',
      subtitle: 'Aerodynamic mastery from airfoil physics to precision indoor obstacle courses.',
      steps: [
        {
          num: '01',
          title: 'Understand',
          desc: 'Flight physics & aerodynamics.',
          icon: (
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17.7 7.7A2.5 2.5 0 1 1 15 10H2" />
              <path d="M19.7 12.3A2.5 2.5 0 1 0 17 15H2" />
              <path d="M15 17.5a2.5 2.5 0 1 1-2.5 2.5H2" />
            </svg>
          ),
        },
        {
          num: '02',
          title: 'Explore',
          desc: 'Drone components & flight systems.',
          icon: (
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
          ),
        },
        {
          num: '03',
          title: 'Operate',
          desc: 'Indoor piloting & obstacle navigation.',
          icon: (
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="9" y="9" width="6" height="6" rx="1.5" />
              <path d="M5 5l4 4m6 0l4-4M5 19l4-4m6 0l4 4" />
              <circle cx="4" cy="4" r="2.5" />
              <circle cx="20" cy="4" r="2.5" />
              <circle cx="4" cy="20" r="2.5" />
              <circle cx="20" cy="20" r="2.5" />
            </svg>
          ),
        },
        {
          num: '04',
          title: 'Calibrate',
          desc: 'Flight telemetry & PID stabilization.',
          icon: (
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="4" y1="6" x2="20" y2="6" />
              <circle cx="9" cy="6" r="2" fill="currentColor" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <circle cx="15" cy="12" r="2" fill="currentColor" />
              <line x1="4" y1="18" x2="20" y2="18" />
              <circle cx="8" cy="18" r="2" fill="currentColor" />
            </svg>
          ),
        },
      ],
    },
  },
];

const DOMAIN_VECTORS = [
  <RoboticArmVector key="robotics" />,
  <AIChipVector key="ai" />,
  <DataChartVector key="data" />,
  <AerialDroneVector key="aerial" />,
];

export interface DomainsSectionProps {
  onSlideChange?: (index: number) => void;
}

export const DomainsSection: React.FC<DomainsSectionProps> = ({ onSlideChange }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeCardIndex, setActiveCardIndex] = useState<number>(-1);
  const activeCardIndexRef = useRef<number>(-1);
  const prevIndexRef = useRef<number>(-1);
  const lastStepTimeRef = useRef<number>(0);
  const stepDirectionRef = useRef<number>(1);
  const modalBoxRef = useRef<HTMLDivElement>(null);
  const modalContentRef = useRef<HTMLDivElement>(null);

  // Sync ref with state
  useEffect(() => {
    activeCardIndexRef.current = activeCardIndex;
  }, [activeCardIndex]);

  // Smooth directional transition whenever activeCardIndex changes in modal
  useEffect(() => {
    if (activeCardIndex < 0) {
      prevIndexRef.current = -1;
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      prevIndexRef.current = activeCardIndex;
      return;
    }

    const wasClosed = prevIndexRef.current === -1;
    prevIndexRef.current = activeCardIndex;

    if (wasClosed) {
      // First open: scale & fade in the entire modal box
      if (modalBoxRef.current) {
        gsap.fromTo(
          modalBoxRef.current,
          { scale: 0.94, opacity: 0, y: 16 },
          { scale: 1, opacity: 1, y: 0, duration: 0.38, ease: 'power3.out' }
        );
      }
    } else {
      // Step transition between domains (e.g. Domain 01 -> Domain 02)
      if (modalContentRef.current) {
        const dir = stepDirectionRef.current || 1;
        const xOffset = dir > 0 ? 50 : -50;

        gsap.fromTo(
          modalContentRef.current,
          {
            x: xOffset,
            opacity: 0,
            filter: 'blur(3px)',
          },
          {
            x: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 0.42,
            ease: 'power2.out',
            clearProps: 'transform,filter',
          }
        );
      }
    }
  }, [activeCardIndex]);

  // Synchronize with SlideTransitions scroll events (Step through cards on scroll)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleStep = (e: Event) => {
      const now = Date.now();
      if (now - lastStepTimeRef.current < 350) {
        e.preventDefault();
        return;
      }

      const customEvent = e as CustomEvent<{ direction: number }>;
      const dir = customEvent.detail?.direction || 1;
      const cur = activeCardIndexRef.current;

      if (dir > 0) {
        // Forward scroll (down): step from Deck (-1) into Domain 01 (Card 0), then 1 -> 2 -> 3
        if (cur < DOMAINS.length - 1) {
          e.preventDefault();
          lastStepTimeRef.current = now;
          stepDirectionRef.current = 1;
          const next = cur === -1 ? 0 : cur + 1;
          setActiveCardIndex(next);
          activeCardIndexRef.current = next;
          onSlideChange?.(next + 3);
        } else {
          // Last domain reached (Domain 04: Aerial Systems):
          // Advance directly to Slide 05 (Pedagogy) without flashing deck overview!
          lastStepTimeRef.current = now;
          // Do NOT call setActiveCardIndex(-1) here to avoid exposing overview deck during transition!
          // Do NOT call e.preventDefault(), so SlideTransitions proceeds to next slide!
        }
      } else {
        // Reverse scroll (up): step back through cards: 3 -> 2 -> 1 -> 0 -> Deck (-1)
        if (cur > -1) {
          e.preventDefault();
          lastStepTimeRef.current = now;
          stepDirectionRef.current = -1;
          const prev = cur - 1;
          setActiveCardIndex(prev);
          activeCardIndexRef.current = prev;
        }
        // At Deck view (-1), e.preventDefault() is NOT called, so SlideTransitions goes back to Slide 03!
      }
    };

    const handleSlideEnter = (e: Event) => {
      const customEvent = e as CustomEvent<{ direction?: number }>;
      const dir = customEvent.detail?.direction ?? 1;
      if (dir === -1) {
        // Entering from Pedagogy in reverse: open Domain 04 (Aerial Systems) directly
        setActiveCardIndex(DOMAINS.length - 1);
        activeCardIndexRef.current = DOMAINS.length - 1;
      } else {
        // Entering from Mission forward: show overview deck
        setActiveCardIndex(-1);
        activeCardIndexRef.current = -1;
      }
    };

    const handleSlideLeave = () => {
      // Behind the closed shutters when slide is hidden, reset modal state
      setActiveCardIndex(-1);
      activeCardIndexRef.current = -1;
    };

    el.addEventListener('slide:step', handleStep);
    el.addEventListener('slide:enter', handleSlideEnter);
    el.addEventListener('slide:leave', handleSlideLeave);
    return () => {
      el.removeEventListener('slide:step', handleStep);
      el.removeEventListener('slide:enter', handleSlideEnter);
      el.removeEventListener('slide:leave', handleSlideLeave);
    };
  }, [onSlideChange]);

  // Touch swipe support for modal on mobile
  const touchStartYRef = useRef<number | null>(null);
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartYRef.current = e.touches[0]?.clientY ?? null;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartYRef.current === null) return;
    const endY = e.changedTouches[0]?.clientY;
    if (endY === undefined) return;
    const deltaY = endY - touchStartYRef.current;
    touchStartYRef.current = null;

    if (Math.abs(deltaY) < 36) return;

    const now = Date.now();
    if (now - lastStepTimeRef.current < 450) return;

    if (deltaY < 0) {
      // Swiped UP (scroll down)
      if (activeCardIndexRef.current < DOMAINS.length - 1) {
        lastStepTimeRef.current = now;
        stepDirectionRef.current = 1;
        const next = activeCardIndexRef.current + 1;
        setActiveCardIndex(next);
        activeCardIndexRef.current = next;
        onSlideChange?.(next + 3);
      } else {
        // Last card: navigate to next slide directly
        lastStepTimeRef.current = now;
        window.dispatchEvent(new CustomEvent('go-to-slide', { detail: 4 }));
      }
    } else {
      // Swiped DOWN (scroll up)
      if (activeCardIndexRef.current > 0) {
        lastStepTimeRef.current = now;
        stepDirectionRef.current = -1;
        const prev = activeCardIndexRef.current - 1;
        setActiveCardIndex(prev);
        activeCardIndexRef.current = prev;
      } else {
        // First card: dismiss modal and return to deck
        lastStepTimeRef.current = now;
        setActiveCardIndex(-1);
        activeCardIndexRef.current = -1;
      }
    }
  };

  // Mouse wheel directly inside open modal dialog or on modal backdrop
  const handleModalWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaY) < 16) return;

    const box = modalBoxRef.current;
    if (box && box.scrollHeight > box.clientHeight + 12) {
      const atTop = box.scrollTop <= 5;
      const atBottom = Math.ceil(box.scrollTop + box.clientHeight) >= box.scrollHeight - 6;
      if ((e.deltaY > 0 && !atBottom) || (e.deltaY < 0 && !atTop)) {
        return; // Allow natural scrolling inside modal
      }
    }

    const now = Date.now();
    if (now - lastStepTimeRef.current < 450) return;

    if (e.deltaY > 0) {
      if (activeCardIndex < DOMAINS.length - 1) {
        lastStepTimeRef.current = now;
        stepDirectionRef.current = 1;
        const next = activeCardIndex + 1;
        setActiveCardIndex(next);
        activeCardIndexRef.current = next;
        onSlideChange?.(next + 3);
      } else {
        // Last card (Domain 04: Aerial Systems): advance directly to Slide 05 (Pedagogy)
        lastStepTimeRef.current = now;
        window.dispatchEvent(new CustomEvent('go-to-slide', { detail: 4 }));
      }
    } else {
      if (activeCardIndex > 0) {
        lastStepTimeRef.current = now;
        stepDirectionRef.current = -1;
        const prev = activeCardIndex - 1;
        setActiveCardIndex(prev);
        activeCardIndexRef.current = prev;
      } else {
        // First card (Domain 01: Robotics): DISMISS MODAL and return to deck!
        lastStepTimeRef.current = now;
        setActiveCardIndex(-1);
        activeCardIndexRef.current = -1;
      }
    }
  };

  // Close modal on Escape key or step through with arrow keys
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeCardIndexRef.current === -1) return;

      if (e.key === 'Escape') {
        setActiveCardIndex(-1);
        activeCardIndexRef.current = -1;
        return;
      }

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        const cur = activeCardIndexRef.current;
        if (cur < DOMAINS.length - 1) {
          const next = cur + 1;
          stepDirectionRef.current = 1;
          setActiveCardIndex(next);
          activeCardIndexRef.current = next;
          onSlideChange?.(next + 3);
        } else {
          window.dispatchEvent(new CustomEvent('go-to-slide', { detail: 4 }));
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        const cur = activeCardIndexRef.current;
        if (cur > 0) {
          const prev = cur - 1;
          stepDirectionRef.current = -1;
          setActiveCardIndex(prev);
          activeCardIndexRef.current = prev;
        } else {
          setActiveCardIndex(-1);
          activeCardIndexRef.current = -1;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onSlideChange]);

  const activeCard = activeCardIndex >= 0 ? DOMAINS[activeCardIndex] : null;

  return (
    <ChapterShell
      id="domains"
      chapterNumber="04"
      theme="light"
      fullBleed={true}
      className="relative w-full min-h-[100svh] lg:h-[100svh] overflow-y-auto lg:overflow-hidden select-none bg-[#FAF8F5]"
    >
      {/* Background ambient gentle wave glows */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-purple-100/35 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 right-0 w-80 h-80 bg-orange-100/35 rounded-full blur-3xl pointer-events-none" />

      {/* Main Centered Container with data-steppable to hook into scroll events */}
      <div
        ref={containerRef}
        data-steppable="true"
        id="technology-suite"
        className="relative w-full my-0 sm:my-auto flex flex-col justify-start sm:justify-center items-center gap-2.5 sm:gap-3 lg:gap-3.5 pt-[calc(var(--header-h,64px)+10px)] pb-20 sm:pb-8 lg:py-6 px-4 sm:px-6 lg:px-8 xl:px-10 box-border select-none z-10 max-w-[1440px] mx-auto min-h-[100svh] lg:min-h-0"
      >
        {/* Top Header: "Our Core Technology Ecosystem" */}
        <div className="w-full text-center shrink-0 pt-0.5 pb-0.5 relative z-10 flex flex-col items-center">
          <div className="flex items-center justify-center gap-2 mb-0.5">
            <span className="h-[1px] w-6 sm:w-10 bg-gradient-to-r from-transparent to-[#b45309]" />
            <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.24em] text-[#b45309] font-bold">
              OUR TECHNOLOGY DOMAINS
            </span>
            <span className="h-[1px] w-6 sm:w-10 bg-gradient-to-l from-transparent to-[#b45309]" />
          </div>

          <h2 className="font-serif text-xl sm:text-2xl lg:text-[28px] xl:text-[32px] font-bold text-[#0F172A] tracking-tight leading-tight text-center">
            {siteConfig.domainsSection.headline}
          </h2>

          {/* Dual-Tone Orange Underline Curve */}
          <div className="w-40 sm:w-56 mx-auto mt-0.5 mb-0.5">
            <div className="h-[2px] w-full rounded-full bg-gradient-to-r from-transparent via-[#b45309]/60 to-transparent shadow-[0_0_8px_rgba(180,83,9,0.3)]" />
          </div>
        </div>

        {/* 4 Straight, Upright Light-Themed Cards (Exact Image 1 Styling) */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5 xl:gap-4.5 items-stretch relative z-10">
          {DOMAINS.map((domain, idx) => (
            <div
              key={domain.id}
              onClick={() => {
                setActiveCardIndex(idx);
                onSlideChange?.(idx + 3);
              }}
              className={`group relative flex flex-col justify-between p-3.5 sm:p-4 xl:p-4.5 rounded-2xl border-2 ${domain.borderColor} ${domain.bgGradient} shadow-xs hover:shadow-lg transition-all duration-300 hover:-translate-y-1.5 cursor-pointer overflow-hidden min-h-[320px] sm:min-h-[340px]`}
            >
              {/* Corner soft pastel wave gradient accent */}
              <div
                className={`absolute bottom-0 right-0 w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-gradient-to-tl ${domain.waveColor} blur-xl pointer-events-none`}
              />
              <div
                className={`absolute bottom-0 right-0 w-20 h-12 bg-gradient-to-tl ${domain.waveColor} rounded-tl-3xl pointer-events-none opacity-80`}
              />

              {/* Card Body - Balanced Vertical Rhythm */}
              <div className="relative z-10 flex-1 flex flex-col justify-between">
                <div>
                  {/* Domain Pill Badge & Number */}
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className={`font-mono text-[8px] sm:text-[8.5px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full border ${domain.tagBg}`}>
                      {domain.tag}
                    </span>
                    <span className="font-mono text-[9px] text-slate-400 font-bold">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Title & Vector Line-Art Icon Row */}
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div>
                      <h3 className="font-serif text-[17px] sm:text-[18px] xl:text-[20px] font-bold text-[#0F172A] leading-tight tracking-tight group-hover:text-[#EA580C] transition-colors">
                        {domain.name}
                      </h3>
                      {/* Horizontal Colored Bar */}
                      <div
                        className="w-10 h-1 rounded-full mt-1.5 mb-1.5"
                        style={{ backgroundColor: domain.barColor }}
                      />
                    </div>
                    <div className="shrink-0 -mt-1 group-hover:scale-108 transition-transform duration-300">
                      {DOMAIN_VECTORS[idx]}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="font-sans text-[11px] sm:text-[11.5px] text-[#475569] leading-snug mb-2 font-normal">
                    {domain.description}
                  </p>
                </div>

                {/* What Students Do - 3 Practical Highlights */}
                <div className="pt-2 my-1 border-t border-slate-200/70 flex flex-col gap-1.5">
                  <span className="font-mono text-[8px] sm:text-[8.5px] uppercase tracking-wider text-slate-400 font-bold block">
                    What Students Do
                  </span>
                  {domain.items.map((item, itemIdx) => (
                    <div key={itemIdx} className="flex items-start gap-1.5 text-[10.5px] sm:text-[11px] text-slate-700 leading-tight">
                      <span
                        className="w-3.5 h-3.5 rounded-full flex items-center justify-center shrink-0 mt-0.5 shadow-2xs"
                        style={{ backgroundColor: `${domain.accentColor}18`, color: domain.accentColor }}
                      >
                        <Check className="w-2.5 h-2.5 stroke-[2.5]" />
                      </span>
                      <span className="font-sans font-medium line-clamp-2">{item}</span>
                    </div>
                  ))}
                </div>

                {/* Process Flow Stage Chips */}
                <div className="pt-2 border-t border-slate-200/70 flex flex-wrap items-center gap-1 sm:gap-1.5">
                  {domain.metrics.map((m) => (
                    <span
                      key={m.value}
                      className="font-mono text-[7px] sm:text-[7.5px] xl:text-[8px] px-1.5 py-0.5 rounded bg-white text-slate-600 font-semibold border border-slate-200/80 shadow-2xs"
                    >
                      {m.value}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Action Footer */}
              <div className="relative z-10 pt-2 border-t border-slate-200/80 mt-2 sm:mt-2.5 flex items-center justify-between text-[11px] sm:text-[11.5px] font-mono font-medium">
                <span className="text-[10px] text-slate-500 font-sans font-medium">
                  Grade 3&ndash;12
                </span>
                <span
                  style={{ color: domain.accentColor }}
                  className="font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                >
                  Explore →
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Full-Width "Computational Foundation" Container (Exact Image 1) */}
        <div className="w-full shrink-0 mt-2 sm:mt-2.5 relative z-10">
          <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white px-4 sm:px-5 py-3 shadow-xs flex flex-col lg:flex-row items-center justify-between gap-3">
            {/* Left: Math/Science Engineering Pedestal & Symbols */}
            <div className="flex items-center gap-3 sm:gap-4 shrink-0 w-full lg:w-auto justify-between lg:justify-start">
              <div className="flex items-center gap-2.5 text-[#EA580C] shrink-0">
                {/* 1. Sigma Symbol Σ */}
                <span className="font-serif text-2xl sm:text-[26px] font-bold leading-none select-none">
                  Σ
                </span>

                {/* 2. Protractor SVG */}
                <svg
                  viewBox="0 0 28 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-6 h-5 sm:w-7 sm:h-5"
                >
                  <path d="M2 18h24" />
                  <path d="M2 18 A12 12 0 0 1 26 18" />
                  <path d="M8 18 A6 6 0 0 1 20 18" />
                  <line x1="14" y1="6" x2="14" y2="8" />
                  <line x1="8" y1="8" x2="9.5" y2="9.5" />
                  <line x1="20" y1="8" x2="18.5" y2="9.5" />
                </svg>

                {/* 3. Drafting Compass SVG */}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5 sm:w-6 sm:h-6"
                >
                  <circle cx="12" cy="4" r="2" fill="currentColor" fillOpacity="0.2" />
                  <line x1="12" y1="2" x2="12" y2="4" />
                  <line x1="11" y1="6" x2="4" y2="22" />
                  <line x1="13" y1="6" x2="20" y2="22" />
                  <line x1="7.5" y1="15" x2="16.5" y2="15" />
                  <circle cx="12" cy="15" r="1.5" fill="currentColor" />
                </svg>
              </div>

              <div className="hidden sm:block w-px h-8 bg-slate-200 shrink-0" />

              {/* Title & Core Description */}
              <div className="text-left flex-1 min-w-0">
                <h4 className="font-serif text-sm sm:text-base font-bold text-[#0F172A] tracking-tight leading-tight">
                  Computational Foundation
                </h4>
                <p className="font-sans text-[10.5px] sm:text-[11.5px] text-[#475569] leading-tight truncate sm:whitespace-normal">
                  Logic, measurement, geometry, data reasoning, algorithms, and problem-solving that support all four.
                </p>
              </div>
            </div>

            {/* Right: 5 Interactive Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-end gap-1.5 sm:gap-2 shrink-0">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-sky-200 bg-sky-50 text-[#0284C7] text-[10.5px] font-mono font-bold shadow-2xs">
                <Puzzle className="w-3 h-3 text-[#0284C7]" />
                <span>Logic</span>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-orange-200 bg-orange-50 text-[#EA580C] text-[10.5px] font-mono font-bold shadow-2xs">
                <Ruler className="w-3 h-3 text-[#EA580C]" />
                <span>Measurement</span>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-purple-200 bg-purple-50 text-[#9333EA] text-[10.5px] font-mono font-bold shadow-2xs">
                <Triangle className="w-3 h-3 text-[#9333EA]" />
                <span>Geometry</span>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-cyan-200 bg-cyan-50 text-[#0891B2] text-[10.5px] font-mono font-bold shadow-2xs">
                <BarChart2 className="w-3 h-3 text-[#0891B2]" />
                <span>Data Reasoning</span>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-emerald-200 bg-emerald-50 text-[#16A34A] text-[10.5px] font-mono font-bold shadow-2xs">
                <Code2 className="w-3 h-3 text-[#16A34A]" />
                <span>Algorithms</span>
              </div>
            </div>
          </div>
        </div>

        {/* ─── Deep-Dive Modal View (Opens on card click) ─── */}
        {activeCard && typeof document !== 'undefined' && createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeCard.name} domain deep-dive`}
            className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-md animate-fadeIn overflow-y-auto"
            onClick={() => {
              setActiveCardIndex(-1);
              activeCardIndexRef.current = -1;
            }}
            onWheel={handleModalWheel}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              ref={modalBoxRef}
              onWheel={handleModalWheel}
              className={`relative w-full max-w-5xl xl:max-w-6xl max-h-[calc(100svh-var(--header-h,64px)-16px)] sm:max-h-[92vh] overflow-y-auto rounded-3xl border-2 ${activeCard.borderColor} bg-white p-4 sm:p-5 lg:p-6 text-[#0F172A] shadow-2xl transition-all duration-500 ease-out my-auto`}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Animated Transition Container for Domain Swaps */}
              <div ref={modalContentRef} key={activeCard.id} className="w-full flex flex-col gap-2.5 sm:gap-3">
                {/* Modal Header */}
                <div className="flex items-start justify-between pb-2 sm:pb-2.5 border-b border-slate-100">
                  <div className="flex items-start gap-2.5 sm:gap-3">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center shadow-xs shrink-0 mt-0.5">
                      {DOMAIN_VECTORS[activeCardIndex]}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-serif text-lg sm:text-xl xl:text-2xl font-bold text-[#0F172A] leading-tight">
                          {activeCard.name}
                        </h3>
                        <span className={`font-mono text-[8px] sm:text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full border ${activeCard.tagBg}`}>
                          Domain 0{activeCardIndex + 1}
                        </span>
                      </div>
                      {activeCard.tagline && (
                        <p className="font-serif italic text-xs sm:text-[13px] text-slate-500 font-light mt-0.5">
                          {activeCard.tagline}
                        </p>
                      )}
                      {/* Accent underline bar directly under tagline matching Image 2 */}
                      <div
                        className="w-12 h-1 rounded-full mt-1.5"
                        style={{ backgroundColor: activeCard.accentColor }}
                      />
                    </div>
                  </div>

                  {/* Right controls: 4-Domain Step Indicator + Prev, Next & Close Button */}
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    {/* Domain Step Pills (01, 02, 03, 04) */}
                    <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 bg-slate-50 border border-slate-200/80 rounded-full">
                      {DOMAINS.map((d, dIdx) => {
                        const isCurrent = activeCardIndex === dIdx;
                        return (
                          <button
                            key={d.id}
                            type="button"
                            onClick={() => {
                              stepDirectionRef.current = dIdx > activeCardIndex ? 1 : -1;
                              setActiveCardIndex(dIdx);
                              onSlideChange?.(dIdx + 3);
                            }}
                            className={`h-2 rounded-full transition-all duration-400 cursor-pointer ${
                              isCurrent ? 'w-6' : 'w-2 bg-slate-200 hover:bg-slate-300'
                            }`}
                            style={{
                              backgroundColor: isCurrent ? activeCard.accentColor : undefined,
                            }}
                            aria-label={`Jump to ${d.name}`}
                          />
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        const prev = activeCardIndex > 0 ? activeCardIndex - 1 : DOMAINS.length - 1;
                        stepDirectionRef.current = -1;
                        setActiveCardIndex(prev);
                        onSlideChange?.(prev + 3);
                      }}
                      className="p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                      aria-label="Previous Domain"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (activeCardIndex === DOMAINS.length - 1) {
                          window.dispatchEvent(new CustomEvent('go-to-slide', { detail: 4 }));
                          return;
                        }

                        const next = activeCardIndex + 1;
                        stepDirectionRef.current = 1;
                        setActiveCardIndex(next);
                        activeCardIndexRef.current = next;
                        onSlideChange?.(next + 3);
                      }}
                      className="p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                      aria-label="Next Domain"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveCardIndex(-1);
                        activeCardIndexRef.current = -1;
                      }}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-mono text-xs font-semibold transition-all cursor-pointer ml-1"
                    >
                      <X className="w-4 h-4" />
                      <span>Close</span>
                    </button>
                  </div>
                </div>

                {/* Middle Section: "What Students Do" Text on Left + Video/Media on Right */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 items-stretch">
                  {/* Left Column (Span 7): Overview Description + What Students Do Ribbon & 3 Action Cards */}
                  <div className="md:col-span-7 flex flex-col justify-between gap-2 sm:gap-2.5">
                    {/* Domain Overview Description - strictly constrained to left column width */}
                    <p className="font-sans text-xs sm:text-[13px] text-[#475569] leading-relaxed font-normal">
                      {activeCard.description}
                    </p>

                    {/* Badge Ribbon Header */}
                    <div className="flex items-center gap-2 mb-0.5">
                      <span
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-white font-sans text-xs font-bold tracking-wide shadow-xs"
                        style={{
                          background: `linear-gradient(135deg, ${activeCard.accentColor}, ${activeCard.barColor})`,
                        }}
                      >
                        <GraduationCap className="w-3.5 h-3.5 text-white" />
                        <span>What Students Do</span>
                      </span>
                    </div>

                    {/* 3 Dedicated Action Cards */}
                    <div className="flex flex-col gap-2 flex-1 justify-between">
                      {activeCard.whatStudentsDo.map((item, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl sm:rounded-2xl border border-slate-200/90 bg-white p-2.5 sm:px-3 sm:py-2.5 flex items-center gap-2.5 sm:gap-3 shadow-2xs hover:border-slate-300 transition-all flex-1"
                        >
                          {/* Solid Color Icon Circle */}
                          <div
                            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full ${item.iconBg} flex items-center justify-center shrink-0 shadow-xs`}
                          >
                            {item.icon}
                          </div>
                          {/* Vertical Divider */}
                          <div className="w-px h-7 bg-slate-200 shrink-0" />
                          {/* Title & Description */}
                          <div className="min-w-0 flex-1">
                            <h5 className="font-sans font-bold text-xs sm:text-[12.5px] text-[#0F172A] leading-tight">
                              {item.title}
                            </h5>
                            <p className="font-sans text-[10.5px] sm:text-[11px] text-[#475569] leading-tight mt-0.5 font-normal line-clamp-2">
                              {item.desc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column (Span 5): Real Video / Photo of the Technology stretched to top */}
                  <div className="md:col-span-5 flex flex-col h-full min-h-[220px] sm:min-h-[250px]">
                    <div className="relative w-full h-full rounded-2xl overflow-hidden border border-slate-200/90 shadow-2xs group bg-slate-900 flex flex-col justify-between">
                      {activeCard.video ? (
                        <video
                          src={activeCard.video}
                          poster={activeCard.image}
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-104 transition-transform duration-700 ease-out"
                        />
                      ) : (
                        <img
                          src={activeCard.image}
                          alt={activeCard.imageSubcaption || activeCard.name}
                          className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-104 transition-transform duration-700 ease-out"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

                      {/* Top Corner Badge */}
                      <div className="relative z-10 m-2.5 self-end bg-white/95 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-black/10 shadow-xs flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: activeCard.accentColor }} />
                        <span className="font-mono text-[8.5px] font-bold text-[#0F172A] uppercase tracking-wider">
                          {activeCard.imageTag || activeCard.name}
                        </span>
                      </div>

                      {/* Bottom Overlay Caption (Matching Images 1 to 4) */}
                      <div className="relative z-10 p-3 sm:p-3.5 text-white">
                        <span
                          className="font-mono text-[9px] uppercase tracking-wider block font-bold mb-0.5"
                          style={{
                            color:
                              activeCard.id === 'robotics'
                                ? '#38BDF8'
                                : activeCard.id === 'ai-ml'
                                ? '#C084FC'
                                : activeCard.id === 'data-analytics'
                                ? '#FB923C'
                                : '#4ADE80',
                          }}
                        >
                          {activeCard.imageCaption || activeCard.name}
                        </span>
                        <span className="font-serif italic text-xs text-white/90 leading-tight block">
                          {activeCard.imageSubcaption}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section: THE LEARNING WORKFLOW / LEARNING PROGRESSION (Matching Reference Image 3 / 4) */}
                <div className="pt-2 sm:pt-2.5 border-t border-slate-100">
                  {/* Header with Title and extending line */}
                  <div className="flex items-center gap-2 mb-2">
                    <span style={{ color: activeCard.accentColor }}>
                      <GitBranch className="w-3.5 h-3.5" />
                    </span>
                    <h5 className="font-sans font-bold text-xs sm:text-[13px] text-[#0F172A] tracking-tight whitespace-nowrap">
                      {activeCard.workflow.badgeTitle}
                    </h5>
                    <div
                      className="h-0.5 flex-1 rounded-full opacity-35"
                      style={{ backgroundColor: activeCard.accentColor }}
                    />
                  </div>

                  {/* Connected Horizontal Step Cards with Arrows */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-1.5 sm:gap-2">
                    {activeCard.workflow.steps.map((st, sIdx) => {
                      const isLast = sIdx === activeCard.workflow.steps.length - 1;
                      return (
                        <React.Fragment key={st.num}>
                          <div
                            className="flex-1 rounded-xl border p-2 sm:p-2.5 flex sm:flex-col justify-between gap-1 shadow-2xs hover:border-slate-300 transition-all"
                            style={{
                              backgroundColor: activeCard.id === 'aerial-systems' ? '#F0FDF4' : '#FFFDF9',
                              borderColor: activeCard.id === 'aerial-systems' ? '#BBF7D0' : '#E2E8F0',
                            }}
                          >
                            <div className="flex items-center gap-1.5 sm:gap-2">
                              <span
                                className="w-4 h-4 sm:w-4.5 sm:h-4.5 rounded-full flex items-center justify-center font-mono text-[9px] font-bold text-white shadow-2xs shrink-0"
                                style={{ backgroundColor: activeCard.accentColor }}
                              >
                                {st.num}
                              </span>
                              <span className="shrink-0" style={{ color: activeCard.accentColor }}>
                                {st.icon}
                              </span>
                              <span className="font-sans font-bold text-[11px] sm:text-xs text-[#0F172A] truncate">
                                {st.title}
                              </span>
                            </div>
                            {st.desc && (
                              <p className="font-sans text-[10px] sm:text-[10.5px] text-[#64748B] leading-tight line-clamp-2 mt-0.5">
                                {st.desc}
                              </p>
                            )}
                          </div>
                          {!isLast && (
                            <ArrowRight
                              className="w-3.5 h-3.5 shrink-0 hidden sm:block -mx-0.5"
                              style={{ color: activeCard.accentColor }}
                            />
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
      </div>
    </ChapterShell>
  );
};

export default DomainsSection;
