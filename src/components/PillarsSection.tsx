import {ArrowRight, Check} from 'lucide-react';
import {SCHOOL_IMAGES, SCHOOL_PILLARS} from '../data/schoolContent';

interface PillarsSectionProps {
  onBookTourClick: () => void;
}

export default function PillarsSection({onBookTourClick}: PillarsSectionProps) {
  return (
    <section id="about" className="bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: editorial narrative + classroom photography */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-bold tracking-wider uppercase text-emerald-700">
                Why Choose River Bank
              </p>
              <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight text-balance">
                Rooted in Nimule, Built for Every Child’s Potential
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                From Early Childhood through Primary 8, we combine structured classroom
                instruction with warm pastoral care so every pupil is known, challenged,
                and supported.
              </p>
            </div>

            <div className="relative overflow-hidden rounded-xl bg-slate-100 border border-slate-200">
              <div className="aspect-[4/3] bg-gradient-to-br from-emerald-900 to-slate-900">
                <img
                  src={SCHOOL_IMAGES.classroomLearning}
                  alt="A River Bank Primary School teacher guiding pupils at wooden desks in Nimule"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 sm:p-5 bg-white border-t border-slate-200 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    Serving Families Across Magwi County
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Riverside Road Campus · Safe Fenced Grounds
                  </p>
                </div>
                <span className="text-xs font-bold text-emerald-700 tabular-nums shrink-0">
                  4 Core Pillars
                </span>
              </div>
            </div>
          </div>

          {/* Right column: 4 numbered pillars */}
          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SCHOOL_PILLARS.map((pillar) => (
                <article
                  key={pillar.number}
                  className="bg-slate-50/70 border border-slate-200 rounded-xl p-6 flex flex-col justify-between hover:border-emerald-300 transition-colors duration-150"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-bold text-emerald-700 tabular-nums">
                        Pillar {pillar.number}
                      </span>
                      <span className="text-2xl font-extrabold text-slate-200 tabular-nums select-none">
                        {pillar.number}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                      {pillar.title}
                    </h3>

                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  <ul className="mt-4 pt-4 border-t border-slate-200/80 space-y-2">
                    {pillar.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-xs font-medium text-slate-700"
                      >
                        <Check
                          className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className="bg-[#0A2240] text-white rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-base font-bold text-white">
                  Experience our classrooms in person
                </p>
                <p className="text-sm text-slate-300 mt-0.5">
                  Walk the Nimule campus and meet our teachers Monday through Friday.
                </p>
              </div>
              <button
                type="button"
                onClick={onBookTourClick}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Schedule a Visit</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
