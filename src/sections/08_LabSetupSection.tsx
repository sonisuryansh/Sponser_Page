import React, { useState, useEffect, useRef, useCallback } from 'react';
import { siteConfig } from '../config/content.config';
import { ChapterShell } from '../components/ChapterShell';
import gsap from 'gsap';

const zoneColorMap = [
  {
    name: 'Software terminals',
    activeBtn: 'bg-cyan-950/85 border-cyan-400 text-cyan-100 shadow-[0_0_16px_rgba(6,182,212,0.4)] ring-1 ring-cyan-400/50',
    dot: 'bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.9)]',
    badge: 'text-cyan-400',
    tag: 'bg-cyan-500/15 border-cyan-500/30 text-cyan-300',
  },
  {
    name: 'Hardware and prototyping bench',
    activeBtn: 'bg-amber-950/85 border-amber-400 text-amber-100 shadow-[0_0_16px_rgba(245,158,11,0.4)] ring-1 ring-amber-400/50',
    dot: 'bg-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.9)]',
    badge: 'text-amber-400',
    tag: 'bg-amber-500/15 border-amber-500/30 text-amber-300',
  },
  {
    name: 'Innovation and maker space',
    activeBtn: 'bg-emerald-950/85 border-emerald-400 text-emerald-100 shadow-[0_0_16px_rgba(16,185,129,0.4)] ring-1 ring-emerald-400/50',
    dot: 'bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.9)]',
    badge: 'text-emerald-400',
    tag: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300',
  },
  {
    name: 'Drone control zone',
    activeBtn: 'bg-sky-950/85 border-sky-400 text-sky-100 shadow-[0_0_16px_rgba(56,189,248,0.4)] ring-1 ring-sky-400/50',
    dot: 'bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.9)]',
    badge: 'text-sky-400',
    tag: 'bg-sky-500/15 border-sky-500/30 text-sky-300',
  },
];

const ZONE_IMAGES: string[] = [
  '/assets/lab_zone_01_terminals.jpg',
  '/assets/lab_zone_02_bench.jpg',
  '/assets/lab_zone_03_maker.jpg',
  '/assets/lab_zone_04_drone.jpg',
];

interface ZoneItem {
  iconType: string;
  title: string;
  desc: string;
}

interface ZoneCardSpec {
  headerIcon: string;
  title: string;
  subtitle: string;
  footerText: string;
  items: ZoneItem[];
}

interface ZoneSpecData {
  zonePill: string;
  title: string;
  tag: string;
  description: string;
  leftCard: ZoneCardSpec;
  rightCard: ZoneCardSpec;
}

const renderZoneIcon = (icon: string, className = 'w-3.5 h-3.5') => {
  switch (icon) {
    case 'laptop':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M2 20h20" />
        </svg>
      );
    case 'tools':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      );
    case 'cube':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
          <line x1="12" y1="22.08" x2="12" y2="12" />
        </svg>
      );
    case 'drone':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="9" y="9" width="6" height="6" rx="1" />
          <path d="M9 9L5 5m10 0l-4 4m4 6l4 4M9 15l-4 4" />
          <circle cx="4" cy="4" r="2" />
          <circle cx="20" cy="4" r="2" />
          <circle cx="4" cy="20" r="2" />
          <circle cx="20" cy="20" r="2" />
        </svg>
      );
    case 'gear':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      );
    case 'monitor':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      );
    case 'code':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
    case 'usb':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="5" r="2" />
          <path d="M12 7v10" />
          <path d="M9 13l3 4 3-4" />
        </svg>
      );
    case 'chart':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      );
    case 'nodes':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
        </svg>
      );
    case 'target':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="6" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      );
    case 'soldering':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2l4 4-8 8H6v-4l8-8z" />
          <line x1="4" y1="20" x2="7" y2="17" />
        </svg>
      );
    case 'power':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="6" width="20" height="12" rx="2" />
          <line x1="6" y1="12" x2="10" y2="12" />
          <line x1="8" y1="10" x2="8" y2="14" />
          <line x1="14" y1="12" x2="18" y2="12" />
        </svg>
      );
    case 'layers':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      );
    case 'scope':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
      );
    case 'wrench':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      );
    case 'chip':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <rect x="9" y="9" width="6" height="6" />
          <line x1="9" y1="1" x2="9" y2="4" />
          <line x1="15" y1="1" x2="15" y2="4" />
          <line x1="9" y1="20" x2="9" y2="23" />
          <line x1="15" y1="20" x2="15" y2="23" />
          <line x1="20" y1="9" x2="23" y2="9" />
          <line x1="20" y1="15" x2="23" y2="15" />
          <line x1="1" y1="9" x2="4" y2="9" />
          <line x1="1" y1="15" x2="4" y2="15" />
        </svg>
      );
    case 'motor':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="3" />
          <path d="m14 10 3-3" />
          <path d="m10 14-3 3" />
        </svg>
      );
    case 'sensor':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4.93 4.93a10 10 0 0 1 14.14 0" />
          <path d="M7.76 7.76a6 6 0 0 1 8.48 0" />
          <circle cx="12" cy="12" r="2" />
          <path d="M12 14v7" />
        </svg>
      );
    case 'search':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      );
    case 'printer3d':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
          <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
          <rect x="6" y="14" width="12" height="8" rx="1" />
          <circle cx="12" cy="17" r="1" />
        </svg>
      );
    case 'laser':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" />
          <line x1="12" y1="2" x2="12" y2="6" />
          <line x1="12" y1="18" x2="12" y2="22" />
          <line x1="2" y1="12" x2="6" y2="12" />
          <line x1="18" y1="12" x2="22" y2="12" />
        </svg>
      );
    case 'arena':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <line x1="3" y1="9" x2="21" y2="9" />
          <line x1="3" y1="15" x2="21" y2="15" />
          <line x1="9" y1="3" x2="9" y2="21" />
          <line x1="15" y1="3" x2="15" y2="21" />
        </svg>
      );
    case 'radio':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="8" width="20" height="14" rx="2" />
          <path d="M4 8V4l8 4" />
          <circle cx="12" cy="15" r="3" />
        </svg>
      );
    case 'gyro':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="1" />
        </svg>
      );
    case 'pin':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
    case 'shield':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      );
    case 'trophy':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
          <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
          <path d="M4 22h16" />
          <path d="M10 14.66V17c0 .55-.45 1-1 1H8v2h8v-2h-1c-.55 0-1-.45-1-1v-2.34" />
          <path d="M18 4H6v7a6 6 0 0 0 12 0V4z" />
        </svg>
      );
    default:
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="8" />
        </svg>
      );
  }
};

interface ItemColorStyle {
  bg: string;
  border: string;
  text: string;
  shadow: string;
}

const ICON_COLOR_MAP: Record<string, ItemColorStyle> = {
  // 3D Printing, Prototyping & CAD: Vibrant Purple & Violet
  printer3d: {
    bg: 'bg-purple-950/70',
    border: 'border-purple-500/40',
    text: 'text-purple-300',
    shadow: 'shadow-[0_0_8px_rgba(168,85,247,0.3)]',
  },
  cube: {
    bg: 'bg-indigo-950/70',
    border: 'border-indigo-500/40',
    text: 'text-indigo-300',
    shadow: 'shadow-[0_0_8px_rgba(99,102,241,0.3)]',
  },
  layers: {
    bg: 'bg-violet-950/70',
    border: 'border-violet-500/40',
    text: 'text-violet-300',
    shadow: 'shadow-[0_0_8px_rgba(139,92,246,0.3)]',
  },

  // Lasers, Targets, Testing & Quality: Rose & Coral
  laser: {
    bg: 'bg-rose-950/70',
    border: 'border-rose-500/40',
    text: 'text-rose-300',
    shadow: 'shadow-[0_0_8px_rgba(244,63,94,0.3)]',
  },
  target: {
    bg: 'bg-rose-950/70',
    border: 'border-rose-500/40',
    text: 'text-rose-300',
    shadow: 'shadow-[0_0_8px_rgba(244,63,94,0.3)]',
  },
  scope: {
    bg: 'bg-pink-950/70',
    border: 'border-pink-500/40',
    text: 'text-pink-300',
    shadow: 'shadow-[0_0_8px_rgba(236,72,153,0.3)]',
  },

  // Computers, Code, Software & Design: Sky & Cyan
  monitor: {
    bg: 'bg-sky-950/70',
    border: 'border-sky-500/40',
    text: 'text-sky-300',
    shadow: 'shadow-[0_0_8px_rgba(56,189,248,0.3)]',
  },
  code: {
    bg: 'bg-cyan-950/70',
    border: 'border-cyan-500/40',
    text: 'text-cyan-300',
    shadow: 'shadow-[0_0_8px_rgba(6,182,212,0.3)]',
  },
  laptop: {
    bg: 'bg-cyan-950/70',
    border: 'border-cyan-500/40',
    text: 'text-cyan-300',
    shadow: 'shadow-[0_0_8px_rgba(6,182,212,0.3)]',
  },

  // Mechanical, Tools & Hardware Bench: Warm Amber & Orange
  wrench: {
    bg: 'bg-amber-950/70',
    border: 'border-amber-500/40',
    text: 'text-amber-300',
    shadow: 'shadow-[0_0_8px_rgba(245,158,11,0.3)]',
  },
  gear: {
    bg: 'bg-orange-950/70',
    border: 'border-orange-500/40',
    text: 'text-orange-300',
    shadow: 'shadow-[0_0_8px_rgba(249,115,22,0.3)]',
  },
  tools: {
    bg: 'bg-amber-950/70',
    border: 'border-amber-500/40',
    text: 'text-amber-300',
    shadow: 'shadow-[0_0_8px_rgba(245,158,11,0.3)]',
  },
  motor: {
    bg: 'bg-amber-950/70',
    border: 'border-amber-500/40',
    text: 'text-amber-300',
    shadow: 'shadow-[0_0_8px_rgba(245,158,11,0.3)]',
  },
  soldering: {
    bg: 'bg-orange-950/70',
    border: 'border-orange-500/40',
    text: 'text-orange-300',
    shadow: 'shadow-[0_0_8px_rgba(249,115,22,0.3)]',
  },

  // Electronics, Sensors, Circuits & Data Nodes: Emerald & Teal
  chip: {
    bg: 'bg-emerald-950/70',
    border: 'border-emerald-500/40',
    text: 'text-emerald-300',
    shadow: 'shadow-[0_0_8px_rgba(16,185,129,0.3)]',
  },
  sensor: {
    bg: 'bg-emerald-950/70',
    border: 'border-emerald-500/40',
    text: 'text-emerald-300',
    shadow: 'shadow-[0_0_8px_rgba(16,185,129,0.3)]',
  },
  nodes: {
    bg: 'bg-teal-950/70',
    border: 'border-teal-500/40',
    text: 'text-teal-300',
    shadow: 'shadow-[0_0_8px_rgba(20,184,166,0.3)]',
  },
  usb: {
    bg: 'bg-teal-950/70',
    border: 'border-teal-500/40',
    text: 'text-teal-300',
    shadow: 'shadow-[0_0_8px_rgba(20,184,166,0.3)]',
  },

  // Flight, Radio, Telemetry & Arena: Fuchsia, Sky & Lime
  drone: {
    bg: 'bg-sky-950/70',
    border: 'border-sky-500/40',
    text: 'text-sky-300',
    shadow: 'shadow-[0_0_8px_rgba(56,189,248,0.3)]',
  },
  gyro: {
    bg: 'bg-violet-950/70',
    border: 'border-violet-500/40',
    text: 'text-violet-300',
    shadow: 'shadow-[0_0_8px_rgba(139,92,246,0.3)]',
  },
  radio: {
    bg: 'bg-fuchsia-950/70',
    border: 'border-fuchsia-500/40',
    text: 'text-fuchsia-300',
    shadow: 'shadow-[0_0_8px_rgba(217,70,239,0.3)]',
  },
  arena: {
    bg: 'bg-lime-950/70',
    border: 'border-lime-500/40',
    text: 'text-lime-300',
    shadow: 'shadow-[0_0_8px_rgba(132,204,22,0.3)]',
  },
  chart: {
    bg: 'bg-emerald-950/70',
    border: 'border-emerald-500/40',
    text: 'text-emerald-300',
    shadow: 'shadow-[0_0_8px_rgba(16,185,129,0.3)]',
  },
  power: {
    bg: 'bg-amber-950/70',
    border: 'border-amber-500/40',
    text: 'text-amber-300',
    shadow: 'shadow-[0_0_8px_rgba(245,158,11,0.3)]',
  },
  search: {
    bg: 'bg-cyan-950/70',
    border: 'border-cyan-500/40',
    text: 'text-cyan-300',
    shadow: 'shadow-[0_0_8px_rgba(6,182,212,0.3)]',
  },
  pin: {
    bg: 'bg-rose-950/70',
    border: 'border-rose-500/40',
    text: 'text-rose-300',
    shadow: 'shadow-[0_0_8px_rgba(244,63,94,0.3)]',
  },
  shield: {
    bg: 'bg-emerald-950/70',
    border: 'border-emerald-500/40',
    text: 'text-emerald-300',
    shadow: 'shadow-[0_0_8px_rgba(16,185,129,0.3)]',
  },
};

const COLOR_CYCLE_LEFT: ItemColorStyle[] = [
  { bg: 'bg-purple-950/70', border: 'border-purple-500/40', text: 'text-purple-300', shadow: 'shadow-[0_0_8px_rgba(168,85,247,0.3)]' },
  { bg: 'bg-rose-950/70', border: 'border-rose-500/40', text: 'text-rose-300', shadow: 'shadow-[0_0_8px_rgba(244,63,94,0.3)]' },
  { bg: 'bg-sky-950/70', border: 'border-sky-500/40', text: 'text-sky-300', shadow: 'shadow-[0_0_8px_rgba(56,189,248,0.3)]' },
  { bg: 'bg-amber-950/70', border: 'border-amber-500/40', text: 'text-amber-300', shadow: 'shadow-[0_0_8px_rgba(245,158,11,0.3)]' },
  { bg: 'bg-emerald-950/70', border: 'border-emerald-500/40', text: 'text-emerald-300', shadow: 'shadow-[0_0_8px_rgba(16,185,129,0.3)]' },
];

const COLOR_CYCLE_RIGHT: ItemColorStyle[] = [
  { bg: 'bg-indigo-950/70', border: 'border-indigo-500/40', text: 'text-indigo-300', shadow: 'shadow-[0_0_8px_rgba(99,102,241,0.3)]' },
  { bg: 'bg-orange-950/70', border: 'border-orange-500/40', text: 'text-orange-300', shadow: 'shadow-[0_0_8px_rgba(249,115,22,0.3)]' },
  { bg: 'bg-teal-950/70', border: 'border-teal-500/40', text: 'text-teal-300', shadow: 'shadow-[0_0_8px_rgba(20,184,166,0.3)]' },
  { bg: 'bg-fuchsia-950/70', border: 'border-fuchsia-500/40', text: 'text-fuchsia-300', shadow: 'shadow-[0_0_8px_rgba(217,70,239,0.3)]' },
  { bg: 'bg-rose-950/70', border: 'border-rose-500/40', text: 'text-rose-300', shadow: 'shadow-[0_0_8px_rgba(244,63,94,0.3)]' },
];

const getZoneItemStyle = (iconType: string, index: number, isRightCard: boolean): ItemColorStyle => {
  return ICON_COLOR_MAP[iconType] || (isRightCard ? COLOR_CYCLE_RIGHT[index % COLOR_CYCLE_RIGHT.length] : COLOR_CYCLE_LEFT[index % COLOR_CYCLE_LEFT.length]);
};

const ZONE_SPEC_DATA: ZoneSpecData[] = [
  {
    // Zone 01: Software Terminals
    zonePill: 'ZONE 01',
    title: 'Software Terminals',
    tag: 'SOFTWARE & DEVELOPMENT',
    description:
      'A dedicated computing environment where students learn programming, develop embedded systems, analyze sensor data, and create real-world technology projects.',
    leftCard: {
      headerIcon: 'laptop',
      title: 'Workstation Hardware & Tools',
      subtitle: 'COMPUTING INFRASTRUCTURE',
      footerText: 'WORKSTATION STANDARD',
      items: [
        {
          iconType: 'monitor',
          title: 'High-Performance Computers',
          desc: 'Intel Core i7 workstations with 32GB RAM for programming, simulations, and engineering applications.',
        },
        {
          iconType: 'code',
          title: 'Development Software',
          desc: 'Pre-installed VS Code, Arduino IDE & PlatformIO for coding and development.',
        },
        {
          iconType: 'usb',
          title: 'Hardware Programming Tools',
          desc: 'ST-Link, J-Link and USB programmers for microcontroller programming and debugging.',
        },
        {
          iconType: 'cube',
          title: 'Engineering Software',
          desc: 'Tools for circuit design, 3D modelling and embedded system development.',
        },
      ],
    },
    rightCard: {
      headerIcon: 'gear',
      title: 'Student Builds & Lab Mastery',
      subtitle: 'PRACTICAL DEVELOPMENT',
      footerText: 'STUDENT ENGINEERING MILESTONES',
      items: [
        {
          iconType: 'code',
          title: 'Embedded Programming',
          desc: 'Write and upload C++ and Python programs to microcontrollers.',
        },
        {
          iconType: 'chart',
          title: 'Live Sensor Monitoring',
          desc: 'Collect and visualize real-time sensor, IMU and serial data.',
        },
        {
          iconType: 'cube',
          title: '3D Design & CAD',
          desc: 'Design printable robot chassis, motor mounts and mechanical parts.',
        },
        {
          iconType: 'nodes',
          title: 'Hardware Integration',
          desc: 'Connect microcontrollers, sensors, motors and electronic components.',
        },
        {
          iconType: 'target',
          title: 'Testing & Debugging',
          desc: 'Identify programming errors, test hardware connections and improve project performance.',
        },
      ],
    },
  },
  {
    // Zone 02: Hardware and Prototyping Bench
    zonePill: 'ZONE 02',
    title: 'Hardware and Prototyping Bench',
    tag: 'ELECTRONICS & HARDWARE ENGINEERING',
    description:
      'A hands-on engineering workspace where students learn electronics, assemble circuits, connect sensors, work with motors, and build functional hardware prototypes.',
    leftCard: {
      headerIcon: 'tools',
      title: 'Professional Electronics Workstations',
      subtitle: 'ELECTRONICS LAB INFRASTRUCTURE',
      footerText: 'ELECTRONICS BENCH STANDARD',
      items: [
        {
          iconType: 'soldering',
          title: 'Soldering Stations',
          desc: 'Temperature-controlled soldering irons (200–450°C) for circuit assembly and component connections.',
        },
        {
          iconType: 'power',
          title: 'DC Power Supplies',
          desc: 'Adjustable 0–30V / 5A digital supplies for testing circuits and powering electronic projects.',
        },
        {
          iconType: 'layers',
          title: 'ESD-Safe Workbenches',
          desc: 'Anti-static mats and grounding equipment to protect sensitive electronic components.',
        },
        {
          iconType: 'scope',
          title: 'Testing Instruments',
          desc: 'Digital multimeters and oscilloscopes (e.g., 100MHz) for measuring voltage, current and signals.',
        },
        {
          iconType: 'wrench',
          title: 'Electronic Hand Tools',
          desc: 'Wire cutters, strippers, precision screwdrivers and PCB handling tools.',
        },
      ],
    },
    rightCard: {
      headerIcon: 'gear',
      title: 'Circuit Building & Hardware Development',
      subtitle: 'HANDS-ON ENGINEERING ACTIVITIES',
      footerText: 'STUDENT HARDWARE MILESTONES',
      items: [
        {
          iconType: 'nodes',
          title: 'Circuit Assembly',
          desc: 'Build electronic circuits using breadboards, sensors, resistors and other components.',
        },
        {
          iconType: 'chip',
          title: 'PCB Prototyping',
          desc: 'Design, assemble and test basic printed circuit board (PCB) projects.',
        },
        {
          iconType: 'motor',
          title: 'Motor & Driver Integration',
          desc: 'Connect and control DC, servo and BLDC motors for robotics applications.',
        },
        {
          iconType: 'sensor',
          title: 'Sensor Integration',
          desc: 'Interface and test sensors with microcontrollers such as Arduino and ESP32.',
        },
        {
          iconType: 'search',
          title: 'Circuit Testing & Debugging',
          desc: 'Identify connection errors, measure electrical signals and troubleshoot hardware problems.',
        },
      ],
    },
  },
  {
    // Zone 03: Innovation & Maker Space
    zonePill: 'ZONE 03',
    title: 'Innovation & Maker Space',
    tag: 'DESIGN, PROTOTYPING & FABRICATION',
    description:
      'A creative engineering workspace where students transform ideas into physical models using 3D design, digital fabrication, mechanical assembly, and rapid prototyping.',
    leftCard: {
      headerIcon: 'cube',
      title: 'Digital Fabrication & Design Equipment',
      subtitle: 'MAKER SPACE INFRASTRUCTURE',
      footerText: 'MAKER SPACE STANDARD',
      items: [
        {
          iconType: 'printer3d',
          title: '3D Printers',
          desc: 'FDM 3D printers for creating prototypes, robot parts, mechanical structures and custom components.',
        },
        {
          iconType: 'laser',
          title: 'Laser Cutting & Engraving',
          desc: 'Enclosed cutting equipment for acrylic panels, labels and custom designs.',
        },
        {
          iconType: 'monitor',
          title: 'Design Workstations',
          desc: 'Computers with 3D modelling and CAD software for designing printable objects.',
        },
        {
          iconType: 'wrench',
          title: 'Assembly Tools',
          desc: 'Precision screwdrivers, hex keys, pliers, measuring tools and fasteners.',
        },
        {
          iconType: 'layers',
          title: 'Prototyping Materials',
          desc: 'PLA filament, acrylic sheets, mounting hardware and reusable building materials.',
        },
      ],
    },
    rightCard: {
      headerIcon: 'gear',
      title: 'Product Design & Prototype Development',
      subtitle: 'CREATIVE ENGINEERING ACTIVITIES',
      footerText: 'STUDENT INNOVATION MILESTONES',
      items: [
        {
          iconType: 'cube',
          title: 'Rapid Prototyping',
          desc: 'Design and 3D-print custom parts for robotics and engineering projects.',
        },
        {
          iconType: 'gear',
          title: 'Mechanical Design',
          desc: 'Build gears, linkages, joints and simple mechanical systems.',
        },
        {
          iconType: 'monitor',
          title: '3D Model Development',
          desc: 'Create and modify 3D models using CAD and design software.',
        },
        {
          iconType: 'nodes',
          title: 'Product Assembly',
          desc: 'Combine printed parts, electronic components and mechanical structures.',
        },
        {
          iconType: 'target',
          title: 'Testing & Improvement',
          desc: 'Test prototypes, identify design problems and improve product functionality.',
        },
      ],
    },
  },
  {
    // Zone 04: Drone Control Zone
    zonePill: 'ZONE 04',
    title: 'Drone Control Zone',
    tag: 'AERIAL SYSTEMS & FLIGHT TECHNOLOGY',
    description:
      'A dedicated aerial technology workspace where students explore drone components, flight controls, sensors, programming, and autonomous flight through supervised practical activities.',
    leftCard: {
      headerIcon: 'drone',
      title: 'Drone Development & Flight Equipment',
      subtitle: 'DRONE LAB INFRASTRUCTURE',
      footerText: 'DRONE LAB STANDARD',
      items: [
        {
          iconType: 'arena',
          title: 'Indoor Flight Arena',
          desc: 'Enclosed safety-netted flying area for controlled drone testing and practice.',
        },
        {
          iconType: 'radio',
          title: 'Drone Controllers',
          desc: 'Radio transmitters and receivers for manual flight control and telemetry.',
        },
        {
          iconType: 'chip',
          title: 'Flight Control Systems',
          desc: 'Flight controllers, gyroscopes, accelerometers, and electronic speed controllers (ESCs).',
        },
        {
          iconType: 'sensor',
          title: 'Navigation Sensors',
          desc: 'Optical flow sensors, distance sensors, and positioning modules for navigation.',
        },
        {
          iconType: 'wrench',
          title: 'Drone Maintenance Tools',
          desc: 'Propeller balancing tools, battery testers, spare motors, and precision repair kits.',
        },
      ],
    },
    rightCard: {
      headerIcon: 'gear',
      title: 'Drone Programming & Flight Operations',
      subtitle: 'AERIAL ENGINEERING & PRACTICAL TRAINING',
      footerText: 'STUDENT AERIAL ENGINEERING MILESTONES',
      items: [
        {
          iconType: 'drone',
          title: 'Drone Assembly',
          desc: 'Understand components, assemble frames, connect motors, and install flight controllers.',
        },
        {
          iconType: 'gyro',
          title: 'Flight Stabilization',
          desc: 'Explore gyroscopes, accelerometers, and basic flight stabilization through experiments.',
        },
        {
          iconType: 'radio',
          title: 'Manual Flight Control',
          desc: 'Learn take-off, landing, hovering, directional movement, and safe drone operation.',
        },
        {
          iconType: 'pin',
          title: 'Sensor-Based Navigation',
          desc: 'Use optical flow and distance sensors for controlled indoor navigation.',
        },
        {
          iconType: 'shield',
          title: 'Obstacle Detection',
          desc: 'Experiment with obstacle avoidance, navigation challenges, and controlled landing procedures.',
        },
      ],
    },
  },
];

export const LabSetupSection: React.FC = () => {
  const [activeZoneIndex, setActiveZoneIndex] = useState(0);
  const [isSectionActive, setIsSectionActive] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const sidePanelRef = useRef<HTMLDivElement>(null);

  const zones = siteConfig.labSetup.zones;

  // Detect whether this section/slide is currently visible and active in viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const checkActive = () => {
      const slideWrapper = el.closest<HTMLElement>('.slide-item');
      if (slideWrapper) {
        const visible = slideWrapper.style.visibility === 'visible' && slideWrapper.style.opacity !== '0';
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

  // Chronological zone cycling when user is on this section
  const activeZoneIndexRef = useRef(activeZoneIndex);
  const lastStepTimeRef = useRef(0);
  useEffect(() => {
    activeZoneIndexRef.current = activeZoneIndex;
  }, [activeZoneIndex]);

  useEffect(() => {
    if (!isSectionActive || isHovered || zones.length <= 1) return;

    const timer = setInterval(() => {
      setActiveZoneIndex((prev) => (prev + 1) % zones.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [isSectionActive, isHovered, zones.length]);

  // Step forward or backward through zones with rate limiting & boundary check
  const stepZone = useCallback(
    (dir: number): boolean => {
      const now = Date.now();
      // 360ms rate limit ensures each wheel tick advances exactly one zone cleanly
      if (now - lastStepTimeRef.current < 360) {
        return true; // Still within cooldown: swallow momentum scroll events!
      }

      const cur = activeZoneIndexRef.current;
      if (dir > 0) {
        if (cur < zones.length - 1) {
          lastStepTimeRef.current = now;
          const next = cur + 1;
          activeZoneIndexRef.current = next;
          setActiveZoneIndex(next);
          return true;
        }
        return false; // Zone 04 reached: allow slide transition to next slide
      } else if (dir < 0) {
        if (cur > 0) {
          lastStepTimeRef.current = now;
          const prev = cur - 1;
          activeZoneIndexRef.current = prev;
          setActiveZoneIndex(prev);
          return true;
        }
        return false; // Zone 01 reached: allow slide transition back
      }
      return false;
    },
    [zones.length]
  );

  // Step through lab zones on SlideTransitions step events, reset on enter & Left/Right arrows
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleStep = (e: Event) => {
      const customEvent = e as CustomEvent<{ direction: number }>;
      const dir = customEvent.detail?.direction || 1;
      const handled = stepZone(dir);
      if (handled) {
        e.preventDefault();
      }
    };

    const handleEnter = (e: Event) => {
      const customEvent = e as CustomEvent<{ direction: number }>;
      const dir = customEvent.detail?.direction || 1;
      const targetIdx = dir > 0 ? 0 : zones.length - 1;
      activeZoneIndexRef.current = targetIdx;
      setActiveZoneIndex(targetIdx);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isSectionActive || document.querySelector('[aria-modal="true"]')) return;
      if (e.key === 'ArrowRight' && stepZone(1)) {
        e.preventDefault();
      } else if (e.key === 'ArrowLeft' && stepZone(-1)) {
        e.preventDefault();
      }
    };

    el.addEventListener('slide:step', handleStep);
    el.addEventListener('slide:enter', handleEnter);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      el.removeEventListener('slide:step', handleStep);
      el.removeEventListener('slide:enter', handleEnter);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isSectionActive, stepZone, zones.length]);

  // Gentle side panel transition when active zone changes
  useEffect(() => {
    if (sidePanelRef.current) {
      gsap.fromTo(
        sidePanelRef.current,
        { opacity: 0.3, y: 10 },
        { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }
      );
    }
  }, [activeZoneIndex]);

  return (
    <ChapterShell
      id="lab-setup"
      chapterNumber="09"
      theme="dark"
      steps={4}
      fullBleed={true}
      className="relative w-full min-h-[100svh] h-auto overflow-visible bg-[#0A0E14] flex flex-col lg:items-center lg:justify-center select-none"
    >
      {/* Viewport Container */}
      <div
        ref={containerRef}
        data-steppable="true"
        className="relative w-full h-auto min-h-[calc(100svh-var(--header-h,64px))] flex-1 flex flex-col justify-between items-center pt-[calc(var(--header-h,64px)+6px)] pb-6 lg:pb-3 px-3 sm:px-5 lg:px-7 lg:pr-14 xl:px-9 xl:pr-14 box-border select-none z-10 max-w-[1380px] mx-auto overflow-visible"
      >
        {/* Main Inset Card Container with HUD Corner Brackets */}
        <div className="relative w-full h-auto min-h-0 flex-1 lg:my-auto bg-[#12161F]/90 backdrop-blur-2xl border border-cyan-500/20 shadow-[0_20px_60px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.1)] rounded-2xl sm:rounded-3xl flex flex-col justify-between p-3 sm:p-3.5 lg:p-3.5 box-border z-10 overflow-visible gap-1.5">
          {/* HUD Corner Brackets */}
          <span aria-hidden="true" className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 border-t-[1.5px] border-l-[1.5px] border-[#F59E0B]/70 rounded-tl-xs" />
          <span aria-hidden="true" className="pointer-events-none absolute top-2.5 right-2.5 h-3.5 w-3.5 border-t-[1.5px] border-r-[1.5px] border-[#F59E0B]/70 rounded-tr-xs" />
          <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 left-2.5 h-3.5 w-3.5 border-b-[1.5px] border-l-[1.5px] border-[#F59E0B]/70 rounded-bl-xs" />
          <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 right-2.5 h-3.5 w-3.5 border-b-[1.5px] border-r-[1.5px] border-[#F59E0B]/70 rounded-br-xs" />

          {/* Eyebrow & Statement Headline */}
          <div className="flex-none max-w-3xl mx-auto text-center">
            <div className="flex items-center justify-center gap-2 mb-0.5">
              <span className="h-[1px] w-6 sm:w-8 bg-[#b45309]/50" />
              <span className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.24em] text-[#b45309]">
                {siteConfig.labSetup.eyebrow}
              </span>
              <span className="h-[1px] w-6 sm:w-8 bg-[#b45309]/50" />
            </div>
            <h2 className="font-serif text-xl sm:text-2xl lg:text-[28px] xl:text-[32px] font-bold leading-tight tracking-tight bg-gradient-to-r from-white via-amber-100 to-amber-400 bg-clip-text text-transparent mb-0.5 text-center">
              {siteConfig.labSetup.headline}
            </h2>
            <p className="text-[11.5px] sm:text-[12.5px] text-white/85 font-sans max-w-2xl mx-auto leading-snug line-clamp-2 font-normal">
              {siteConfig.labSetup.paragraph}
            </p>
          </div>

          {/* Top-Down Lab Layout & Interactive Hotspot Zones - Balanced 5:7 Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 lg:gap-3.5 items-stretch flex-1 min-h-0 border-t border-white/10 pt-1.5 sm:pt-2 overflow-visible lg:overflow-hidden">
            {/* Lab Visualization Photo (16:9 uncropped panorama) + 2x2 Zone Buttons separated below */}
            <div className="lg:col-span-5 flex flex-col justify-center gap-2 sm:gap-2.5 h-auto lg:h-full min-h-0 shrink-0">
              {/* Wide 16:9 Photo Viewport (zero horizontal lab clipping) */}
              <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-cyan-500/25 bg-[#060B14] shadow-xl">
                {ZONE_IMAGES.map((imgSrc, idx) => (
                  <img
                    key={idx}
                    src={imgSrc}
                    alt={zones[idx]?.name || `Zone 0${idx + 1}`}
                    className={`absolute inset-0 w-full h-full object-cover object-center filter brightness-95 contrast-105 transition-opacity duration-500 ease-in-out ${activeZoneIndex === idx ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none'
                      }`}
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25 pointer-events-none" />

                {/* Active Zone Indicator Tag */}
                <div className="absolute top-2.5 left-2.5 z-10 inline-flex items-center gap-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/20 px-2.5 py-0.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${(zoneColorMap[activeZoneIndex] || zoneColorMap[0]).dot}`} />
                  <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-white">
                    Zone 0{activeZoneIndex + 1} • {zones[activeZoneIndex]?.name}
                  </span>
                </div>
              </div>

              {/* 2x2 Zone Switcher Buttons (cleanly separated below photo) */}
              <div
                className="grid grid-cols-2 gap-1.5 sm:gap-2 flex-none"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                {zones.map((zone, idx) => {
                  const isActive = activeZoneIndex === idx;
                  const cInfo = zoneColorMap[idx] || zoneColorMap[0];

                  return (
                    <button
                      key={zone.id}
                      onClick={() => setActiveZoneIndex(idx)}
                      className={`text-left p-2 sm:p-2.5 rounded-xl backdrop-blur-md transition-all font-mono tracking-wider cursor-pointer border ${isActive
                        ? cInfo.activeBtn
                        : 'bg-[#09111e]/85 border-white/15 text-white/80 hover:bg-[#0d1726] hover:border-white/30 hover:text-white'
                        }`}
                    >
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="font-semibold text-[9px] sm:text-[10px]">ZONE 0{idx + 1}</span>
                        <span
                          className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full transition-all ${isActive ? cInfo.dot : 'bg-white/40'
                            }`}
                        />
                      </div>
                      <div className="font-sans font-semibold text-[11px] sm:text-[12px] truncate text-white">
                        {zone.name}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Detailed Side Panel for Active Zone (Span 7 of 12 - Reference Matched Layout) */}
            <div
              ref={sidePanelRef}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="lg:col-span-7 p-2 sm:p-2.5 lg:p-3 rounded-2xl bg-[#09111e]/90 border border-cyan-500/30 backdrop-blur-xl flex flex-col justify-between h-auto lg:h-full min-h-0 shadow-[0_12px_40px_rgba(0,0,0,0.7),inset_0_1px_1px_rgba(255,255,255,0.08)] overflow-visible lg:overflow-hidden gap-1.5"
            >
              {(() => {
                const spec = ZONE_SPEC_DATA[activeZoneIndex] || ZONE_SPEC_DATA[0];
                return (
                  <div className="flex-1 flex flex-col justify-between min-h-0 gap-1 sm:gap-1.5 overflow-visible lg:overflow-hidden">
                    {/* Active Zone Header with Pill, Title & Tag */}
                    <div className="flex-none text-center pt-0.5">
                      <div className="flex items-center justify-center gap-2 sm:gap-2.5 flex-wrap">
                        <span className="bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-black font-mono font-extrabold text-[9.5px] sm:text-[10.5px] px-2.5 py-0.5 rounded-full shadow-sm tracking-wide">
                          {spec.zonePill}
                        </span>
                        <h3 className="font-serif text-base sm:text-lg lg:text-[20px] text-white font-bold tracking-tight">
                          {spec.title}
                        </h3>
                        <span className="text-white/30 font-light hidden sm:inline">|</span>
                        <span className="font-mono text-[8.5px] sm:text-[9.5px] tracking-wider uppercase text-cyan-300 px-2.5 py-0.5 rounded-full border border-cyan-500/40 bg-cyan-950/40 font-semibold shadow-xs">
                          {spec.tag}
                        </span>
                      </div>
                      <p className="text-[10px] sm:text-[11px] text-white/80 font-sans italic text-center max-w-xl mx-auto leading-tight mt-1 line-clamp-2 font-normal">
                        {spec.description}
                      </p>
                    </div>

                    {/* Middle Two-Column Grid: Hardware Specs & Student Mastery Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5 flex-1 min-h-0 items-stretch my-0.5">
                      {/* Left Card: Hardware & Infrastructure */}
                      <div className="p-2 sm:p-2.5 rounded-xl bg-[#0d1726]/85 border border-sky-500/30 flex flex-col justify-between min-h-0 shadow-[0_4px_16px_rgba(0,0,0,0.4)] overflow-hidden">
                        {/* Card Header */}
                        <div className="flex items-center gap-2 pb-1.5 border-b border-sky-500/20 flex-none">
                          <div className="w-6 h-6 rounded-lg bg-sky-500/20 border border-sky-500/40 flex items-center justify-center text-sky-400 shrink-0 shadow-[0_0_8px_rgba(56,189,248,0.35)]">
                            {renderZoneIcon(spec.leftCard.headerIcon, 'w-3.5 h-3.5')}
                          </div>
                          <div className="min-w-0">
                            <h4 className="font-serif text-[12px] sm:text-[13px] font-bold text-white leading-tight truncate">
                              {spec.leftCard.title}
                            </h4>
                            <p className="font-mono text-[8px] sm:text-[8.5px] font-bold tracking-wider uppercase text-sky-400/90 leading-none mt-0.5">
                              {spec.leftCard.subtitle}
                            </p>
                          </div>
                        </div>

                        {/* Items list */}
                        <div className="flex-1 flex flex-col justify-evenly py-1 gap-1 sm:gap-1.5 overflow-hidden">
                          {spec.leftCard.items.map((item, i) => {
                            const itemStyle = getZoneItemStyle(item.iconType, i, false);
                            return (
                              <div key={i} className="flex items-start gap-2 group">
                                <div
                                  className={`w-5 h-5 sm:w-5.5 sm:h-5.5 rounded-md ${itemStyle.bg} border ${itemStyle.border} flex items-center justify-center ${itemStyle.text} shrink-0 mt-0.5 ${itemStyle.shadow} transition-transform group-hover:scale-110`}
                                >
                                  {renderZoneIcon(item.iconType, 'w-2.5 h-2.5 sm:w-3 sm:h-3')}
                                </div>
                                <div className="min-w-0 flex-1">
                                  <div className="text-[10px] sm:text-[10.5px] font-bold text-white leading-tight font-sans group-hover:text-white transition-colors">
                                    {item.title}
                                  </div>
                                  <div className="text-[8.5px] sm:text-[9px] text-white/75 font-sans leading-tight mt-0.5 line-clamp-2">
                                    {item.desc}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        {/* Footer Standard */}
                        <div className="rounded-lg bg-gradient-to-r from-sky-950/60 via-sky-900/30 to-sky-950/60 border border-sky-500/30 py-1 px-2.5 flex items-center justify-center gap-1.5 text-sky-300 font-mono text-[8px] sm:text-[8.5px] font-bold tracking-widest uppercase shadow-xs shrink-0">
                          {renderZoneIcon('layers', 'w-3 h-3 text-sky-400')}
                          <span>{spec.leftCard.footerText}</span>
                        </div>
                      </div>

                      {/* Right Card: Practical Activities & Mastery */}
                      <div className="p-2 sm:p-2.5 rounded-xl bg-[#0d1726]/85 border border-amber-500/30 flex flex-col justify-between min-h-0 shadow-[0_4px_16px_rgba(0,0,0,0.4)] overflow-hidden">
                        {/* Card Header */}
                        <div className="flex items-center gap-2 pb-1.5 border-b border-amber-500/20 flex-none">
                          <div className="w-6 h-6 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0 shadow-[0_0_8px_rgba(245,158,11,0.35)]">
                            {renderZoneIcon(spec.rightCard.headerIcon, 'w-3.5 h-3.5')}
                          </div>
                          <div className="min-w-0">
                            <h4 className="font-serif text-[12px] sm:text-[13px] font-bold text-white leading-tight truncate">
                              {spec.rightCard.title}
                            </h4>
                            <p className="font-mono text-[8px] sm:text-[8.5px] font-bold tracking-wider uppercase text-amber-400/90 leading-none mt-0.5">
                              {spec.rightCard.subtitle}
                            </p>
                          </div>
                        </div>

                        {/* Items list */}
                        <div className="flex-1 flex flex-col justify-evenly py-1 gap-1 sm:gap-1.5 overflow-hidden">
                          {spec.rightCard.items.map((item, i) => {
                            const itemStyle = getZoneItemStyle(item.iconType, i, true);
                            return (
                              <div key={i} className="flex items-start gap-2 group">
                                <div
                                  className={`w-5 h-5 sm:w-5.5 sm:h-5.5 rounded-md ${itemStyle.bg} border ${itemStyle.border} flex items-center justify-center ${itemStyle.text} shrink-0 mt-0.5 ${itemStyle.shadow} transition-transform group-hover:scale-110`}
                                >
                                  {renderZoneIcon(item.iconType, 'w-2.5 h-2.5 sm:w-3 sm:h-3')}
                                </div>
                                <div className="min-w-0 flex-1">
                                  <div className="text-[10px] sm:text-[10.5px] font-bold text-white leading-tight font-sans group-hover:text-white transition-colors">
                                    {item.title}
                                  </div>
                                  <div className="text-[8.5px] sm:text-[9px] text-white/75 font-sans leading-tight mt-0.5 line-clamp-2">
                                    {item.desc}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        {/* Footer Milestone */}
                        <div className="rounded-lg bg-gradient-to-r from-amber-950/60 via-amber-900/30 to-amber-950/60 border border-amber-500/30 py-1 px-2.5 flex items-center justify-center gap-1.5 text-amber-300 font-mono text-[8px] sm:text-[8.5px] font-bold tracking-widest uppercase shadow-xs shrink-0">
                          {renderZoneIcon('trophy', 'w-3 h-3 text-amber-400')}
                          <span>{spec.rightCard.footerText}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>

          {/* Safety & Compliance Badge Inside Card Footer */}
          <div className="border-t border-white/10 pt-1.5 mt-0.5 flex flex-col sm:flex-row items-center sm:justify-between gap-1 text-[8.5px] sm:text-[9.5px] font-mono text-white/50 flex-none text-center sm:text-left">
            <span>Electrical, ESD &amp; Ventilation Safety Compliant</span>
            <span>Dual Fire-Extinguisher &amp; First-Aid Protocol</span>
          </div>
        </div>
      </div>
    </ChapterShell>
  );
};
