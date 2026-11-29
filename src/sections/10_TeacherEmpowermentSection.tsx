import React from 'react';
import { ChapterShell } from '../components/ChapterShell';
import {
  BookOpen,
  ClipboardCheck,
  Calendar,
  Users,
  GraduationCap,
  Sparkles,
} from 'lucide-react';

interface TeacherCapability {
  id: string;
  iconBg: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  badge?: string;
}

const TEACHER_CAPABILITIES: TeacherCapability[] = [
  {
    id: 'notes',
    iconBg: 'bg-[#0284C7]',
    icon: <BookOpen className="w-4 h-4 text-white" />,
    title: 'Smart Notes & Study Materials',
    description: 'Convert books and PDFs into structured notes and student-friendly resources.',
  },
  {
    id: 'assessments',
    iconBg: 'bg-[#EA580C]',
    icon: <ClipboardCheck className="w-4 h-4 text-white" />,
    title: 'Automated Assessment Preparation',
    description: 'Create MCQs, question banks, worksheets, quizzes, and evaluation materials.',
  },
  {
    id: 'planning',
    iconBg: 'bg-[#0284C7]',
    icon: <Calendar className="w-4 h-4 text-white" />,
    title: 'AI-Assisted Lesson Planning',
    description: 'Prepare lesson plans, classroom activities, and subject-wise teaching resources.',
  },
  {
    id: 'personalized',
    iconBg: 'bg-[#EA580C]',
    icon: <Users className="w-4 h-4 text-white" />,
    title: 'Personalized Learning Resources',
    description: 'Develop different explanations, practice exercises, and learning materials for varied learning levels.',
    badge: 'Recommended',
  },
];

interface TrainingModule {
  num: string;
  toolName: string;
  toolBadge: React.ReactNode;
  title: string;
  description: string;
}

const TRAINING_MODULES: TrainingModule[] = [
  {
    num: '01',
    toolName: 'NotebookLM',
    toolBadge: (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-teal-50 border border-teal-200 text-teal-800 font-bold text-[10px]">
        <span className="w-2 h-2 rounded-full bg-teal-600" />
        NotebookLM
      </span>
    ),
    title: 'Transforming Learning Materials into Smart Notes',
    description: 'Create notes, summaries, question banks, lesson resources, and revision material.',
  },
  {
    num: '02',
    toolName: 'OneNote',
    toolBadge: (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-purple-50 border border-purple-200 text-purple-900 font-bold text-[10px]">
        <span className="w-3.5 h-3.5 rounded bg-[#7719AA] text-white flex items-center justify-center text-[9px] font-sans">N</span>
        OneNote
      </span>
    ),
    title: 'Interactive Classroom Learning with OneNote',
    description: 'Create digital subject notebooks, interactive class notes, and organized learning resources.',
  },
  {
    num: '03',
    toolName: 'Forms & Teams',
    toolBadge: (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-indigo-50 border border-indigo-200 text-indigo-900 font-bold text-[10px]">
        <span className="w-3.5 h-3.5 rounded bg-[#464EB8] text-white flex items-center justify-center text-[9px] font-sans">T</span>
        Forms &amp; Teams
      </span>
    ),
    title: 'Smart Classroom Management with Microsoft Forms & Teams',
    description: 'Create class groups, online quizzes, manage assignments, and track student progress.',
  },
  {
    num: '04',
    toolName: 'ChatGPT',
    toolBadge: (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-900 font-bold text-[10px]">
        <span className="w-3.5 h-3.5 rounded-full bg-[#10A37F] text-white flex items-center justify-center text-[8.5px]">✦</span>
        ChatGPT
      </span>
    ),
    title: 'Unlocking Creativity with Generative AI',
    description: 'Generate lesson plans, worksheets, presentations, creative activities, and learning materials.',
  },
  {
    num: '05',
    toolName: 'Excel & Power BI',
    toolBadge: (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 border border-amber-200 text-amber-900 font-bold text-[10px]">
        <span className="w-3.5 h-3.5 rounded bg-[#107C41] text-white flex items-center justify-center text-[9px] font-sans">X</span>
        Excel &amp; Power BI
      </span>
    ),
    title: 'Turning Data into Smarter Decisions',
    description: 'Analyze marks and attendance, identify learning gaps, and create performance reports and dashboards.',
  },
];

export const TeacherEmpowermentSection: React.FC = () => {
  return (
    <ChapterShell
      id="teacher-empowerment"
      chapterNumber="10"
      theme="light"
      fullBleed={true}
      className="relative min-h-[100svh] w-full overflow-y-auto bg-[#FAF6EE] lg:h-[100svh] lg:overflow-hidden flex flex-col justify-center select-none"
    >
      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1380px] flex-col justify-between px-3 sm:px-6 lg:px-8 py-2.5 pt-[calc(var(--header-h,64px)+6px)] pb-3.5 lg:h-full lg:min-h-0 lg:overflow-hidden">
        
        {/* Header Block: Teachers Empowering Through Digital Transformation */}
        <header className="flex-none text-center">
          <div className="flex items-center justify-center gap-2 mb-0.5">
            <span className="h-[1px] w-6 sm:w-8 bg-[#b45309]/50" />
            <span className="font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.24em] text-[#b45309]">
              EDUCATOR SUPPORT
            </span>
            <span className="h-[1px] w-6 sm:w-8 bg-[#b45309]/50" />
          </div>

          <h2 className="font-serif text-xl sm:text-2xl lg:text-[29px] font-bold leading-tight tracking-tight text-[#0F172A]">
            Teachers Empowering Through Digital Transformation
          </h2>

          <p className="mx-auto mt-0.5 max-w-2xl font-sans text-xs sm:text-[13px] leading-snug text-slate-700">
            <strong className="text-[#0F172A] font-bold">Our Instructors</strong> run the student programme.{' '}
            <strong className="text-[#EA580C] font-bold">Teachers</strong> get practical technology workshops to integrate AI into everyday teaching.
          </p>
        </header>

        {/* Main Content Grid: Image 1 (Left 4 Capabilities) + Image 2/3 (Right 5 Modules) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-3.5 items-stretch flex-1 min-h-0 my-1 lg:my-1.5">
          
          {/* LEFT COLUMN: Everyday AI Capabilities (Image 1) - Span 5 of 12 */}
          <div className="lg:col-span-5 rounded-2xl border border-slate-200/90 bg-white p-3 sm:p-3.5 shadow-xs flex flex-col justify-between overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-1 flex-none">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#0284C7]" />
                <h3 className="font-serif text-sm sm:text-base font-bold text-[#0F172A] tracking-tight">
                  Everyday Teaching Capabilities
                </h3>
              </div>
              <span className="font-mono text-[9px] font-semibold text-slate-500 uppercase tracking-wider bg-slate-50 px-2 py-0.5 rounded border border-slate-200/80">
                Core AI Tools
              </span>
            </div>

            {/* 4 Capability Cards from Image 1 */}
            <div className="flex-1 flex flex-col justify-evenly gap-1.5 sm:gap-2 min-h-0 py-0.5">
              {TEACHER_CAPABILITIES.map((cap) => (
                <div
                  key={cap.id}
                  className="rounded-xl border border-slate-100 bg-[#FAF9F6]/80 p-2 sm:p-2.5 flex items-start gap-2.5 hover:border-sky-200 transition-colors shadow-2xs"
                >
                  {/* Rounded icon box */}
                  <div className={`w-8 h-8 rounded-lg ${cap.iconBg} flex items-center justify-center shrink-0 shadow-2xs mt-0.5`}>
                    {cap.icon}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <h4 className="font-sans font-bold text-xs sm:text-[12.5px] text-[#0F172A] leading-tight">
                        {cap.title}
                      </h4>
                      {cap.badge && (
                        <span className="font-sans text-[8.5px] font-bold uppercase tracking-wider px-1.5 py-0.2 rounded-full bg-[#EA580C] text-white shadow-2xs">
                          {cap.badge}
                        </span>
                      )}
                    </div>
                    <p className="font-sans text-[10.5px] sm:text-[11px] text-slate-600 mt-0.5 leading-snug">
                      {cap.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Turnkey Reassurance */}
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] sm:text-[10.5px] text-slate-600 font-sans flex-none">
              <span className="inline-flex items-center gap-1 text-[#0284C7] font-semibold">
                <Sparkles className="w-3 h-3 text-[#0284C7]" />
                Zero Teaching Load on School Faculty
              </span>
              <span className="font-mono text-[9px] text-slate-500">
                4–5 Short Sessions
              </span>
            </div>
          </div>

          {/* RIGHT COLUMN: 5 Teacher Training Modules (Image 2 & 3) - Span 7 of 12 */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200/90 bg-white p-3 sm:p-3.5 shadow-xs flex flex-col justify-between overflow-hidden">
            
            {/* Header Banner matching Image 3 */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 border-b border-slate-100 pb-2 mb-1 flex-none">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-xl bg-gradient-to-r from-sky-600 to-blue-700 text-white shadow-2xs">
                <GraduationCap className="w-4 h-4 text-white shrink-0" />
                <span className="font-serif font-bold text-xs sm:text-sm tracking-wide">
                  Teacher Training Modules
                </span>
              </div>
              <p className="font-sans text-[10.5px] sm:text-[11.5px] text-slate-600 leading-tight max-w-md sm:text-right">
                Five practical technology workshops designed to help teachers integrate AI and digital tools into everyday teaching.
              </p>
            </div>

            {/* 5 Module Rows matching Image 3 & Image 2 */}
            <div className="flex-1 flex flex-col justify-evenly gap-1.5 sm:gap-2 min-h-0 py-0.5">
              {TRAINING_MODULES.map((mod) => (
                <div
                  key={mod.num}
                  className="rounded-xl border border-slate-100 bg-[#FAF9F6] p-2 sm:p-2.5 flex items-center gap-2 sm:gap-2.5 shadow-2xs hover:border-amber-300 transition-colors"
                >
                  {/* Number Badge (Image 3 orange circle) */}
                  <div className="w-6 h-6 rounded-full bg-[#FEF3C7] border border-[#FDE68A] text-[#92400E] font-bold text-[10px] font-mono flex items-center justify-center shrink-0 shadow-2xs">
                    {mod.num}
                  </div>

                  {/* Tool Badge */}
                  <div className="shrink-0 min-w-[95px] sm:min-w-[110px]">
                    {mod.toolBadge}
                  </div>

                  {/* Vertical Divider */}
                  <span className="h-4 w-px bg-slate-200 shrink-0 hidden sm:block" />

                  {/* Content: Title & Description */}
                  <div className="min-w-0 flex-1">
                    <h4 className="font-sans font-bold text-[11px] sm:text-[12px] text-[#0F172A] leading-tight truncate">
                      {mod.title}
                    </h4>
                    <p className="font-sans text-[10px] sm:text-[10.5px] text-slate-600 leading-snug mt-0.5 line-clamp-1">
                      {mod.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Footer Details */}
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] sm:text-[10.5px] text-slate-600 font-sans flex-none">
              <span className="inline-flex items-center gap-1 font-medium text-amber-800">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                Hands-on Digital Toolchain Mastery
              </span>
              <span className="font-mono text-[9px] text-slate-500">
                Completed within 4–5 workshops
              </span>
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
