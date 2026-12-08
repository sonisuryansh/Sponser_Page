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
  cardTint: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  badge?: string;
}

const TEACHER_CAPABILITIES: TeacherCapability[] = [
  {
    id: 'notes',
    iconBg: 'bg-[#0284C7]',
    cardTint: 'bg-gradient-to-r from-[#EFF6FF] to-white border-sky-200/75',
    icon: <BookOpen className="w-4 h-4 text-white" />,
    title: 'Smart Notes & Study Materials',
    description: 'Convert books and PDFs into structured notes and student-friendly resources.',
  },
  {
    id: 'assessments',
    iconBg: 'bg-[#F97316]',
    cardTint: 'bg-gradient-to-r from-[#FFF7ED] to-white border-orange-200/75',
    icon: <ClipboardCheck className="w-4 h-4 text-white" />,
    title: 'Automated Assessment Preparation',
    description: 'Create MCQs, question banks, worksheets, quizzes, and evaluation materials.',
  },
  {
    id: 'planning',
    iconBg: 'bg-[#7C3AED]',
    cardTint: 'bg-gradient-to-r from-[#F5F3FF] to-white border-purple-200/75',
    icon: <Calendar className="w-4 h-4 text-white" />,
    title: 'AI-Assisted Lesson Planning',
    description: 'Prepare lesson plans, classroom activities, and subject-wise teaching resources.',
  },
  {
    id: 'personalized',
    iconBg: 'bg-[#10B981]',
    cardTint: 'bg-gradient-to-r from-[#ECFDF5] to-white border-emerald-200/75',
    icon: <Users className="w-4 h-4 text-white" />,
    title: 'Personalized Learning Resources',
    description: 'Develop different explanations, practice exercises, and learning materials for varied learning levels.',
    badge: 'Recommended',
  },
];

interface TrainingModule {
  num: string;
  title: string;
  description: string;
}

const TRAINING_MODULES: TrainingModule[] = [
  {
    num: '01',
    title: 'Transforming Learning Materials into Smart Notes',
    description: 'Create notes, summaries, question banks, lesson resources, and revision material.',
  },
  {
    num: '02',
    title: 'Interactive Classroom Learning with OneNote',
    description: 'Create digital subject notebooks, interactive class notes, and organized learning resources.',
  },
  {
    num: '03',
    title: 'Smart Classroom Management with Microsoft Forms & Teams',
    description: 'Create class groups, online quizzes, manage assignments, and track student progress.',
  },
  {
    num: '04',
    title: 'Unlocking Creativity with Generative AI',
    description: 'Generate lesson plans, worksheets, presentations, creative activities, and learning materials.',
  },
  {
    num: '05',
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
      className="relative min-h-[100svh] w-full overflow-visible bg-[#FAF6EE] flex flex-col justify-center select-none"
    >
      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-[1380px] flex-col justify-between px-3 sm:px-6 lg:px-8 lg:pr-14 xl:pr-14 py-2.5 pt-[calc(var(--header-h,64px)+4px)] pb-5 lg:pb-3 h-auto overflow-visible">
        
        {/* Header Block: Teachers Empowering Through Digital Transformation */}
        <header className="flex-none text-center">
          <div className="flex items-center justify-center gap-2 mb-0.5">
            <span className="h-[1px] w-6 sm:w-8 bg-[#b45309]/50" />
            <span className="font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.24em] text-[#b45309]">
              EDUCATOR SUPPORT
            </span>
            <span className="h-[1px] w-6 sm:w-8 bg-[#b45309]/50" />
          </div>

          <h2 className="font-serif text-xl sm:text-2xl lg:text-[28px] xl:text-[32px] font-bold leading-tight tracking-tight text-[#0F172A]">
            Teachers Empowering Through Digital Transformation
          </h2>

          <p className="mx-auto mt-0.5 max-w-2xl font-sans text-xs sm:text-[13px] leading-snug text-slate-700">
            <strong className="text-[#0F172A] font-bold">Our Instructors</strong> run the student programme.{' '}
            <strong className="text-[#EA580C] font-bold">Teachers</strong> get practical technology workshops to integrate AI into everyday teaching.
          </p>
        </header>

        {/* Main Unified Inset Card: Combining all 3 sections into one continuous master card */}
        <div className="relative w-full rounded-2xl sm:rounded-3xl border border-slate-200/80 bg-white/95 p-2.5 sm:p-3.5 lg:p-4 shadow-[0_18px_50px_rgba(15,23,42,0.06)] flex-1 min-h-0 my-1 lg:my-1.5 overflow-visible lg:overflow-hidden flex flex-col justify-between">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-4 items-stretch flex-1 min-h-0 overflow-visible lg:overflow-hidden">
            
            {/* COLUMN 1: Everyday AI Capabilities - Span 4 of 12 */}
            <div className="lg:col-span-4 flex flex-col justify-between min-h-0 lg:border-r border-slate-200/70 lg:pr-4 pb-2.5 lg:pb-0 border-b lg:border-b-0 overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-100 pb-1.5 mb-1 flex-none">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-[#0284C7] to-[#1D63FF] text-white shadow-xs rounded-full">
                  <Sparkles className="w-3.5 h-3.5 text-white shrink-0 drop-shadow-xs" />
                  <h3 className="font-serif font-bold text-xs sm:text-[12.5px] tracking-wide text-white drop-shadow-xs whitespace-nowrap">
                    Everyday Capabilities
                  </h3>
                </div>

                <span className="font-sans text-[9px] font-bold text-[#0369A1] uppercase tracking-wider bg-[#EFF6FF] px-2.5 py-0.5 rounded-full border border-sky-200/80">
                  Core AI Tools
                </span>
              </div>

              {/* 4 Pastel Capability Cards */}
              <div className="flex-1 flex flex-col justify-evenly gap-1.5 min-h-0 py-0.5">
                {TEACHER_CAPABILITIES.map((cap) => (
                  <div
                    key={cap.id}
                    className={`rounded-xl border p-2 sm:p-2.5 flex items-start gap-2.5 shadow-2xs transition-transform hover:-translate-y-0.5 ${cap.cardTint}`}
                  >
                    {/* Rounded icon box */}
                    <div className={`w-7 h-7 rounded-lg ${cap.iconBg} flex items-center justify-center shrink-0 shadow-2xs mt-0.5`}>
                      {cap.icon}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <h4 className="font-sans font-bold text-[11px] sm:text-[11.5px] text-[#0F172A] leading-tight">
                          {cap.title}
                        </h4>
                        {cap.badge && (
                          <span className="font-sans text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#F97316] text-white shadow-2xs">
                            {cap.badge}
                          </span>
                        )}
                      </div>
                      <p className="font-sans text-[10px] sm:text-[10.5px] text-slate-600 mt-0.5 leading-snug">
                        {cap.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom Turnkey Reassurance */}
              <div className="pt-1.5 border-t border-slate-100 flex items-center justify-between text-[9.5px] sm:text-[10px] text-slate-600 font-sans flex-none">
                <span className="inline-flex items-center gap-1 text-[#0284C7] font-bold">
                  <Sparkles className="w-3 h-3 text-[#0284C7]" />
                  Zero Faculty Extra Load
                </span>
                <span className="font-mono text-[8.5px] text-slate-500">
                  4–5 Short Sessions
                </span>
              </div>
            </div>

            {/* COLUMN 2: 5 Teacher Training Modules - Span 5 of 12 */}
            <div className="lg:col-span-5 flex flex-col justify-between min-h-0 lg:border-r border-slate-200/70 lg:pr-4 pb-2.5 lg:pb-0 border-b lg:border-b-0 overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-100 pb-1.5 mb-1 flex-none">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-[#EA580C] to-[#F97316] text-white shadow-xs rounded-full shrink-0">
                  <GraduationCap className="w-3.5 h-3.5 text-white shrink-0 drop-shadow-xs" />
                  <h3 className="font-serif font-bold text-xs sm:text-[12.5px] tracking-wide text-white drop-shadow-xs whitespace-nowrap">
                    Teacher Training Modules
                  </h3>
                </div>

                <span className="font-sans text-[9px] text-[#C2410C] font-bold uppercase bg-[#FFF7ED] px-2.5 py-0.5 rounded-full border border-orange-200/80">
                  5 Workshops
                </span>
              </div>

              {/* 5 Module Rows */}
              <div className="flex-1 flex flex-col justify-evenly gap-1.5 min-h-0 py-0.5">
                {TRAINING_MODULES.map((mod) => (
                  <div
                    key={mod.num}
                    className="rounded-xl border border-orange-200/65 bg-gradient-to-r from-[#FFF7ED]/70 to-white p-2 flex items-center gap-2.5 shadow-2xs hover:border-orange-300 transition-colors"
                  >
                    {/* Number Badge (solid orange circle) */}
                    <div className="w-6 h-6 rounded-full bg-[#F97316] text-white font-bold text-[10px] font-mono flex items-center justify-center shrink-0 shadow-2xs">
                      {mod.num}
                    </div>

                    {/* Content: Title & Description */}
                    <div className="min-w-0 flex-1">
                      <h4 className="font-sans font-bold text-[10.5px] sm:text-[11px] text-[#0F172A] leading-tight">
                        {mod.title}
                      </h4>
                      <p className="font-sans text-[9.5px] sm:text-[10px] text-slate-600 leading-snug mt-0.5">
                        {mod.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom Footer Details */}
              <div className="pt-1.5 border-t border-slate-100 flex items-center justify-between text-[9.5px] sm:text-[10px] text-slate-600 font-sans flex-none">
                <span className="inline-flex items-center gap-1.5 font-bold text-[#C2410C]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
                  Digital Toolchain Mastery
                </span>
                <span className="font-mono text-[8.5px] text-slate-500">
                  Completed in 4–5 workshops
                </span>
              </div>
            </div>

            {/* COLUMN 3: Concentric Curved Orange Photo + Royal-Navy Caption + Tinted Callout Cards */}
            <div className="lg:col-span-3 flex flex-col justify-between min-h-0 overflow-hidden">
              {/* Concentric orange wrapper prevents uneven top-left corner sliver */}
              <div className="relative flex-1 min-h-[190px] lg:min-h-[210px] p-[4px] bg-gradient-to-b from-[#F97316] to-[#EA580C] rounded-tl-[48px] rounded-tr-2xl rounded-b-2xl shadow-md">
                <div className="relative w-full h-full rounded-tl-[44px] rounded-tr-[13px] rounded-b-[13px] overflow-hidden border-[2.5px] border-white bg-slate-900">
                  <img
                    src="/assets/teacher_empowerment_faculty.jpg"
                    alt="School teachers upskilling with digital AI tools in hands-on collaborative workshop"
                    className="w-full h-full object-cover object-[center_28%] brightness-[1.03] contrast-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071633]/92 via-[#092554]/25 to-transparent pointer-events-none" />

                  <div className="absolute bottom-2.5 left-2.5 right-2.5 text-white pointer-events-none">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F97316] font-sans text-[8px] font-bold uppercase tracking-wider mb-1 text-white">
                      Faculty Upskilling
                    </span>
                    <p className="font-serif text-[12px] sm:text-[13px] font-bold leading-tight text-white">
                      Collaborative AI Workshops
                    </p>
                  </div>
                </div>
              </div>

              {/* Reassurance Value Points below image */}
              <div className="flex-none flex flex-col gap-1.5 mt-2 font-sans">
                <div className="flex items-start gap-2 rounded-xl bg-[#EFF6FF] border border-sky-200/80 p-2">
                  <div className="w-5 h-5 rounded-full bg-[#0284C7] flex items-center justify-center text-white shrink-0 mt-0.5">
                    <Sparkles className="w-2.5 h-2.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-bold text-[10.5px] text-[#0F172A] leading-tight">
                      Full Mentor Delivery
                    </div>
                    <div className="text-[9px] text-slate-600 leading-tight">
                      Taught directly by MedhaArc Labs trainers.
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2 rounded-xl bg-[#FFF7ED] border border-orange-200/80 p-2">
                  <div className="w-5 h-5 rounded-full bg-[#F97316] flex items-center justify-center text-white shrink-0 mt-0.5">
                    <Users className="w-2.5 h-2.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-bold text-[10.5px] text-[#0F172A] leading-tight">
                      Lifetime Faculty Asset
                    </div>
                    <div className="text-[9px] text-slate-600 leading-tight">
                      Skills remain permanently with your school.
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Status Tag */}
              <div className="pt-1.5 mt-1.5 border-t border-slate-100 flex items-center justify-between text-[9px] font-mono text-slate-500 flex-none">
                <span>Classroom Ready</span>
                <span className="text-emerald-600 font-semibold">100% Practical</span>
              </div>
            </div>

          </div>

        </div>

        {/* Bottom Royal-Navy Tagline Pill */}
        <footer className="flex-none text-center pt-1">
          <div className="mx-auto max-w-2xl rounded-xl bg-gradient-to-r from-[#092554] via-[#0D3370] to-[#081F47] px-5 py-2 shadow-md inline-flex items-center justify-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#FFCA64]" />
            <p className="font-sans text-xs sm:text-[13px] font-bold text-white tracking-wide">
              Skills that stay with your teachers.
            </p>
          </div>
        </footer>

      </div>
    </ChapterShell>
  );
};

export default TeacherEmpowermentSection;
