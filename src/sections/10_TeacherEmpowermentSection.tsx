import React from 'react';
import { ChapterShell } from '../components/ChapterShell';
import {
  GraduationCap,
  CheckCircle2,
  Users,
  Calendar,
  Layers,
  ShieldCheck,
  Laptop,
  Network,
  Settings,
} from 'lucide-react';

interface WorkshopJourneyStep {
  number: number;
  icon: React.ReactNode;
  title: string;
  description: string;
}

const WORKSHOP_STEPS: WorkshopJourneyStep[] = [
  {
    number: 1,
    icon: <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />,
    title: 'AI Foundations & Responsible Use',
    description: 'Using AI and LLM tools ethically and responsibly: accuracy, privacy and student data.',
  },
  {
    number: 2,
    icon: <Laptop className="w-4 h-4 text-purple-600 shrink-0" />,
    title: 'Choosing the Right AI Tools',
    description: 'Which tool is best for which job, and how to use them in the daily work routine.',
  },
  {
    number: 3,
    icon: <Network className="w-4 h-4 text-teal-600 shrink-0" />,
    title: 'AI Tool Integration',
    description: 'Making several tools work together toward one finished output.',
  },
  {
    number: 4,
    icon: <Settings className="w-4 h-4 text-orange-600 shrink-0" />,
    title: 'Smart Automation',
    description: 'Simple automations that support routine daily tasks.',
  },
  {
    number: 5,
    icon: <Layers className="w-4 h-4 text-indigo-600 shrink-0" />,
    title: 'AI Assistants & Emerging Trends',
    description:
      'Building your own AI assistants (custom GPTs, projects, artifacts) with a set task and expertise for better output, plus AI advancements and how to put them to use.',
  },
];

export const TeacherEmpowermentSection: React.FC = () => {
  return (
    <ChapterShell
      id="teacher-empowerment"
      chapterNumber="10"
      theme="light"
      fullBleed={true}
      className="relative min-h-[100svh] w-full overflow-y-auto bg-[#FAF6EE] lg:h-[100svh] lg:overflow-hidden flex flex-col justify-center"
    >
      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1360px] flex-col justify-between px-3 sm:px-6 lg:px-8 py-2.5 pt-[calc(var(--header-h,64px)+6px)] pb-3.5 lg:h-full lg:min-h-0 lg:overflow-hidden">
        
        {/* Header Block */}
        <header className="flex-none text-center">
          <div className="flex items-center justify-center gap-2 mb-0.5">
            <span className="h-[1px] w-6 sm:w-8 bg-[#b45309]/50" />
            <span className="font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.24em] text-[#b45309]">
              EDUCATOR SUPPORT
            </span>
            <span className="h-[1px] w-6 sm:w-8 bg-[#b45309]/50" />
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl lg:text-[32px] font-bold leading-tight tracking-tight text-[#0F172A]">
            Teacher Empowerment
          </h2>

          <p className="mx-auto mt-0.5 max-w-2xl font-sans text-xs sm:text-[13px] leading-snug text-slate-700">
            <strong className="text-[#0F172A] font-bold">Our Instructors</strong> run the student programme.{' '}
            <strong className="text-[#EA580C] font-bold">Teachers</strong> get a few workshops to get ahead with AI.
          </p>
        </header>

        {/* Top 2 Cards: For Students & For Teachers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-3.5 my-1 lg:my-1.5 flex-none items-stretch">
          
          {/* Left Card: For Students */}
          <div className="relative rounded-2xl border border-sky-200/80 bg-[#F0F7FF] p-3 sm:p-3.5 shadow-xs flex items-center gap-3 sm:gap-4 overflow-hidden">
            {/* Blue Mortarboard / Graduation Icon */}
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-sky-100/90 border border-sky-200/90 flex items-center justify-center text-[#0284C7] shrink-0 shadow-2xs">
              <GraduationCap className="w-7 h-7 sm:w-8 sm:h-8" />
            </div>

            <div className="min-w-0 flex-1">
              <span className="inline-block px-2 py-0.5 rounded-full bg-sky-100 text-[#0284C7] font-mono text-[8.5px] sm:text-[9px] font-bold uppercase tracking-wider mb-0.5">
                FOR STUDENTS
              </span>
              <h3 className="font-serif text-base sm:text-lg lg:text-[19px] font-bold text-[#0F172A] leading-tight">
                Handled by our Instructors
              </h3>
              <p className="font-sans text-[11px] sm:text-[12px] text-slate-600 mt-0.5 leading-snug">
                Curriculum delivered entirely by MedhaArc Labs Instructors/Mentors.
              </p>
              
              <div className="mt-1.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/90 border border-sky-200/80 text-[10.5px] sm:text-[11px] text-slate-700 font-medium shadow-2xs">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
                <span>No extra preparation or load for school teachers</span>
              </div>
            </div>
          </div>

          {/* Right Card: For Teachers */}
          <div className="relative rounded-2xl border border-amber-200/80 bg-[#FFF9F2] p-3 sm:p-3.5 shadow-xs flex items-center gap-3 sm:gap-4 overflow-hidden">
            {/* Orange Users / Mentors Icon */}
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-amber-100/90 border border-amber-200/90 flex items-center justify-center text-[#EA580C] shrink-0 shadow-2xs">
              <Users className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>

            <div className="min-w-0 flex-1">
              <span className="inline-block px-2 py-0.5 rounded-full bg-amber-100 text-[#C2410C] font-mono text-[8.5px] sm:text-[9px] font-bold uppercase tracking-wider mb-0.5">
                FOR TEACHERS
              </span>
              <h3 className="font-serif text-base sm:text-lg lg:text-[19px] font-bold text-[#0F172A] leading-tight">
                AI Skills Workshops
              </h3>
              <p className="font-sans text-[11px] sm:text-[12px] text-slate-600 mt-0.5 leading-snug">
                Short workshops to upgrade their own skills with AI.
              </p>
              
              <div className="mt-1.5 flex flex-wrap gap-1.5 sm:gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FEF3C7]/90 border border-amber-200/80 text-[10px] sm:text-[10.5px] text-[#92400E] font-medium shadow-2xs">
                  <Calendar className="w-3 h-3 text-[#EA580C] shrink-0" />
                  <span>After the programme is under way</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FEF3C7]/90 border border-amber-200/80 text-[10px] sm:text-[10.5px] text-[#92400E] font-medium shadow-2xs">
                  <Layers className="w-3 h-3 text-[#EA580C] shrink-0" />
                  <span>Completed within 4–5 workshops</span>
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Lower Section: Teacher Workshop Journey & Photo */}
        <div className="flex-1 min-h-0 flex flex-col justify-between my-0.5">
          {/* Subheader */}
          <div className="flex items-center gap-2 mb-1 flex-none">
            <span className="w-1.5 h-4 sm:h-5 rounded-full bg-[#EA580C]" />
            <h3 className="font-serif text-base sm:text-lg lg:text-[19px] font-bold text-[#0F172A] tracking-tight">
              Teacher Workshop Journey
            </h3>
          </div>

          {/* Grid Split: 5 Steps Timeline & Collaboration Photo */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-2.5 sm:gap-3.5 items-stretch flex-1 min-h-0">
            
            {/* Left 5 Steps */}
            <div className="flex flex-col justify-between gap-1 sm:gap-1.5 relative">
              {/* Connecting vertical dashed line behind step numbers */}
              <div className="absolute left-[11px] sm:left-[13px] top-3 bottom-3 w-[1.5px] border-l-[1.5px] border-dashed border-amber-300/80 pointer-events-none" />

              {WORKSHOP_STEPS.map((step) => (
                <div key={step.number} className="relative flex items-center gap-2 sm:gap-2.5 z-10 flex-1">
                  {/* Numbered Circular Badge */}
                  <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#FEF3C7] border border-[#FDE68A] text-[#92400E] font-bold text-[10px] sm:text-[11px] font-mono flex items-center justify-center shrink-0 shadow-2xs">
                    {step.number}
                  </div>

                  {/* Step Card */}
                  <div className="flex-1 h-full rounded-xl border border-slate-200/90 bg-white px-2.5 sm:px-3 py-1.5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2.5 hover:border-amber-300/80 transition-colors">
                    <div className="flex items-center gap-2 shrink-0 min-w-[210px] sm:min-w-[230px]">
                      {step.icon}
                      <span className="font-serif sm:font-sans font-bold text-[11px] sm:text-[12px] text-[#0F172A] whitespace-nowrap">
                        {step.title}
                      </span>
                    </div>

                    <span className="h-3.5 w-px bg-slate-200 shrink-0 hidden sm:block" />

                    <p className="font-sans text-[10px] sm:text-[11px] text-slate-600 leading-snug flex-1">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Photo */}
            <div className="relative rounded-2xl overflow-hidden border border-slate-200/90 shadow-xs bg-slate-100 flex items-center justify-center min-h-[160px] lg:min-h-0 h-full">
              <img
                src="/assets/teacher_workshop_group.jpg"
                alt="School teachers upskilling with AI tools in collaboration"
                className="w-full h-full object-cover object-center filter brightness-[1.02] contrast-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent pointer-events-none" />
            </div>

          </div>
        </div>

        {/* Bottom Tagline */}
        <footer className="flex-none pt-1.5 sm:pt-2 border-t border-slate-200/70 text-center">
          <div className="flex items-center justify-center gap-2.5 sm:gap-4">
            <span className="h-[1px] w-8 sm:w-16 bg-[#b45309]/30" />
            <p className="font-serif text-xs sm:text-sm lg:text-[15px] font-bold text-[#0F172A] tracking-tight">
              Skills that stay with your teachers.
            </p>
            <span className="h-[1px] w-8 sm:w-16 bg-[#b45309]/30" />
          </div>
        </footer>

      </div>
    </ChapterShell>
  );
};

export default TeacherEmpowermentSection;
