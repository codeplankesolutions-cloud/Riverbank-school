import {useState} from 'react';
import {ArrowRight, BookOpen, Clock} from 'lucide-react';
import {ACADEMIC_PROGRAMS, SCHOOL_IMAGES} from '../data/schoolContent';

interface AcademicsSectionProps {
  onInquireStage: (stageTitle: string) => void;
}

export default function AcademicsSection({
  onInquireStage,
}: AcademicsSectionProps) {
  const [activeId, setActiveId] = useState(ACADEMIC_PROGRAMS[0].id);
  const activeProgram =
    ACADEMIC_PROGRAMS.find((program) => program.id === activeId) ||
    ACADEMIC_PROGRAMS[0];

  return (
    <section id="academics" className="bg-[#0A2240] text-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold tracking-wider uppercase text-emerald-400">
            Academic Pathways
          </p>
          <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight text-balance">
            A Steady Journey from Nursery Steps to Primary 8 Excellence
          </h2>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">
            Every stage follows the Republic of South Sudan National Curriculum while
            nurturing curiosity, confident English communication, and practical problem
            solving.
          </p>
        </div>

        {/* Interactive stage selector tabs */}
        <div
          role="tablist"
          aria-label="Academic stages at River Bank Primary School"
          className="mt-10 flex flex-wrap gap-2 p-1.5 bg-[#07172C] border border-white/10 rounded-xl"
        >
          {ACADEMIC_PROGRAMS.map((program) => {
            const isActive = program.id === activeProgram.id;
            return (
              <button
                key={program.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(program.id)}
                className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <span className="tabular-nums mr-1.5 opacity-80">
                  {program.number}.
                </span>
                <span>{program.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active stage detail panel */}
        <div
          role="tabpanel"
          className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-[#07172C] border border-white/15 rounded-2xl p-6 sm:p-8"
        >
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-amber-300">
                <span>{activeProgram.stageLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="text-emerald-300">{activeProgram.ageGroup}</span>
              </div>

              <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {activeProgram.title}
              </h3>

              <p className="mt-3 text-base text-slate-200 leading-relaxed">
                {activeProgram.summary}
              </p>

              <div className="mt-6">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300 mb-3">
                  <BookOpen className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                  <span>Key Learning Areas</span>
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeProgram.coreSubjects.map((subject) => (
                    <div
                      key={subject}
                      className="px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-sm font-medium text-white"
                    >
                      {subject}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-2.5 text-sm text-slate-300">
                <Clock
                  className="w-4 h-4 text-amber-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{activeProgram.dailyHighlight}</span>
              </div>

              <button
                type="button"
                onClick={() => onInquireStage(activeProgram.title)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Inquire for This Stage</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 overflow-hidden rounded-xl border border-white/15 bg-gradient-to-br from-emerald-900 to-slate-900 min-h-[260px]">
            <img
              src={SCHOOL_IMAGES.stemActivity}
              alt="Upper primary pupils at River Bank Primary School studying geography and mathematics together"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
