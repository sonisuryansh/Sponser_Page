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

        {/* Main Content Grid: Capabilities + Modules + Faculty Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 sm:gap-3 items-stretch flex-1 min-h-0 my-1 lg:my-1.5">
          
          {/* COLUMN 1: Everyday AI Capabilities (Image 1) - Span 4 of 12 */}
          <div className="lg:col-span-4 rounded-2xl border border-slate-200/90 bg-white p-2.5 sm:p-3 shadow-xs flex flex-col justify-between overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-100 pb-1.5 mb-1 flex-none">
              {/* Ribbon Banner matching Image 1 */}
              <div className="relative -ml-2.5 sm:-ml-3 -mt-0.5 inline-flex items-center gap-1.5 pl-2.5 sm:pl-3 pr-5 sm:pr-6 py-1 bg-gradient-to-r from-[#0353c7] via-[#0260e8] to-[#0165f6] text-white shadow-xs [clip-path:polygon(0_0,100%_0,calc(100%-12px)_100%,0_100%)] rounded-tl-md">
                <Sparkles className="w-3.5 h-3.5 text-white shrink-0 drop-shadow-xs" />
                <h3 className="font-serif font-bold text-xs sm:text-[12.5px] tracking-wide text-white drop-shadow-xs whitespace-nowrap">
                  Everyday Capabilities
                </h3>
                {/* 3D ribbon fold shadow triangle */}
                <span className="absolute -bottom-1.5 left-0 w-0 h-0 border-t-[6px] border-t-[#002b66] border-l-[6px] border-l-transparent pointer-events-none" />
              </div>

              <span className="font-mono text-[8.5px] font-semibold text-slate-500 uppercase tracking-wider bg-slate-50 px-1.5 py-0.5 rounded border border-slate-200/80">
                Core AI Tools
              </span>
            </div>

            {/* 4 Capability Cards from Image 1 */}
            <div className="flex-1 flex flex-col justify-evenly gap-1.5 min-h-0 py-0.5">
              {TEACHER_CAPABILITIES.map((cap) => (
                <div
                  key={cap.id}
                  className="rounded-xl border border-slate-100 bg-[#FAF9F6]/80 p-2 sm:p-2 flex items-start gap-2 hover:border-sky-200 transition-colors shadow-2xs"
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
                        <span className="font-sans text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.2 rounded-full bg-[#EA580C] text-white shadow-2xs">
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
              <span className="inline-flex items-center gap-1 text-[#0284C7] font-semibold">
                <Sparkles className="w-3 h-3 text-[#0284C7]" />
                Zero Faculty Extra Load
              </span>
              <span className="font-mono text-[8.5px] text-slate-500">
                4–5 Short Sessions
              </span>
            </div>
          </div>

          {/* COLUMN 2: 5 Teacher Training Modules (Image 2 & 3) - Span 5 of 12 */}
          <div className="lg:col-span-5 rounded-2xl border border-slate-200/90 bg-white p-2.5 sm:p-3 shadow-xs flex flex-col justify-between overflow-hidden">
            {/* Header Banner matching Image 1 */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-1.5 mb-1 flex-none">
              <div className="relative -ml-2.5 sm:-ml-3 -mt-0.5 inline-flex items-center gap-1.5 pl-2.5 sm:pl-3 pr-5 sm:pr-6 py-1 bg-gradient-to-r from-[#0353c7] via-[#0260e8] to-[#0165f6] text-white shadow-xs [clip-path:polygon(0_0,100%_0,calc(100%-12px)_100%,0_100%)] rounded-tl-md shrink-0">
                <GraduationCap className="w-3.5 h-3.5 text-white shrink-0 drop-shadow-xs" />
                <h3 className="font-serif font-bold text-xs sm:text-[12.5px] tracking-wide text-white drop-shadow-xs whitespace-nowrap">
                  Teacher Training Modules
                </h3>
                {/* 3D ribbon fold shadow triangle */}
                <span className="absolute -bottom-1.5 left-0 w-0 h-0 border-t-[6px] border-t-[#002b66] border-l-[6px] border-l-transparent pointer-events-none" />
              </div>

              <span className="font-mono text-[8.5px] text-slate-500 font-semibold bg-slate-50 px-1.5 py-0.5 rounded border border-slate-200/80">
                5 Workshops
              </span>
            </div>

            {/* 5 Module Rows matching Image 2 */}
            <div className="flex-1 flex flex-col justify-evenly gap-1 sm:gap-1.5 min-h-0 py-0.5">
              {TRAINING_MODULES.map((mod) => (
                <div
                  key={mod.num}
                  className="rounded-xl border border-slate-100 bg-[#FAF9F6] p-1.5 sm:p-2 flex items-center gap-2 shadow-2xs hover:border-amber-300 transition-colors"
                >
                  {/* Number Badge (orange circle) */}
                  <div className="w-5.5 h-5.5 rounded-full bg-[#FEF3C7] border border-[#FDE68A] text-[#92400E] font-bold text-[9.5px] font-mono flex items-center justify-center shrink-0 shadow-2xs">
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
              <span className="inline-flex items-center gap-1 font-medium text-amber-800">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                Digital Toolchain Mastery
              </span>
              <span className="font-mono text-[8.5px] text-slate-500">
                Completed in 4–5 workshops
              </span>
            </div>
          </div>

          {/* COLUMN 3: Real Faculty Photo Showcase - Span 3 of 12 */}
          <div className="lg:col-span-3 rounded-2xl border border-slate-200/90 bg-white p-2.5 sm:p-3 shadow-xs flex flex-col justify-between overflow-hidden">
            {/* Top High-Resolution Teacher Image */}
            <div className="relative w-full h-44 sm:h-52 lg:h-[220px] rounded-xl overflow-hidden border border-slate-200/90 shadow-xs bg-slate-100 shrink-0">
              <img
                src="/assets/teacher_empowerment_faculty.jpg"
                alt="School teachers upskilling with digital AI tools in hands-on collaborative workshop"
                className="w-full h-full object-cover object-[center_35%] filter brightness-[1.03] contrast-[1.03]"
                style={{ imageRendering: '-webkit-optimize-contrast' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />
              
              <div className="absolute bottom-2 left-2.5 right-2.5 text-white pointer-events-none">
                <span className="inline-block px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 font-mono text-[8px] font-bold uppercase tracking-wider mb-0.5">
                  FACULTY UPSKILLING
                </span>
                <p className="font-serif text-[11.5px] sm:text-[12.5px] font-bold leading-tight drop-shadow-sm text-white">
                  Collaborative AI Workshops
                </p>
              </div>
            </div>

            {/* Reassurance Value Points below image */}
            <div className="flex-1 flex flex-col justify-evenly py-1.5 min-h-0 border-t border-slate-100 mt-2 gap-1.5 font-sans">
              <div className="flex items-start gap-2">
                <div className="w-5 h-5 rounded-full bg-sky-100 border border-sky-200 flex items-center justify-center text-[#0284C7] shrink-0 mt-0.5">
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

              <div className="flex items-start gap-2">
                <div className="w-5 h-5 rounded-full bg-amber-100 border border-amber-200 flex items-center justify-center text-[#EA580C] shrink-0 mt-0.5">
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
            <div className="pt-1.5 border-t border-slate-100 flex items-center justify-between text-[9px] font-mono text-slate-500 flex-none">
              <span>Classroom Ready</span>
              <span className="text-emerald-600 font-semibold">100% Practical</span>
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
