import {ArrowRight, CalendarDays} from 'lucide-react';
import {SCHOOL_IMAGES} from '../data/schoolContent';
import {
  SchoolBulletin,
  getCategoryLabel,
  getDaysUntilLabel,
} from '../utils/schoolCalendar';

interface HeroSectionProps {
  nextBulletin: SchoolBulletin;
  referenceDateIso: string;
  onApplyClick: () => void;
  onInspectBulletin: (bulletin: SchoolBulletin) => void;
}

const HERO_STATS = [
  {value: '12+', label: 'Years in Nimule'},
  {value: '640+', label: 'Enrolled Pupils'},
  {value: '1:22', label: 'Class Ratio'},
  {value: '98%', label: 'P8 Transition'},
];

export default function HeroSection({
  nextBulletin,
  referenceDateIso,
  onApplyClick,
  onInspectBulletin,
}: HeroSectionProps) {
  const daysLabel = getDaysUntilLabel(
    nextBulletin.dateIso,
    referenceDateIso,
    nextBulletin.endDateIso,
  );

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0A2240] text-white"
    >
      {/* Background campus photography with resilient gradient fallback */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#07172C] via-[#0A2240] to-[#0E3A32]">
        <img
          src={SCHOOL_IMAGES.heroCampus}
          alt="Pupils in navy and emerald uniforms walking across River Bank Primary School courtyard in Nimule, South Sudan"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#07172C]/95 via-[#0A2240]/82 to-[#07172C]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#07172C]/80 via-transparent to-transparent"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 text-sm font-medium text-amber-300 mb-5">
            <span className="w-8 h-0.5 bg-amber-400 shrink-0" aria-hidden="true" />
            <span>Nimule, Eastern Equatoria · Nursery to Primary 8</span>
          </div>

          <h1 className="text-[clamp(2.25rem,4.4vw,3.85rem)] font-extrabold leading-[1.08] tracking-tight text-white text-balance">
            Nurturing <span className="text-emerald-400">Bright Minds</span> Along the Nile
          </h1>

          <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
            River Bank Primary School unites the South Sudan National Curriculum with
            strong foundational literacy, caring mentorship, and vibrant community spirit
            in the heart of Nimule.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onApplyClick}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
            >
              <span>Apply for 2027</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <a
              href="#ticker"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white border border-white/35 bg-white/10 hover:bg-white/20 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <CalendarDays className="w-4 h-4 text-emerald-300" aria-hidden="true" />
              <span>View Term Dates</span>
            </a>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4 bg-[#07172C]/75 backdrop-blur-sm border border-white/15 rounded-xl p-5">
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col justify-center">
                <span className="text-2xl sm:text-3xl font-bold text-white tabular-nums tracking-tight">
                  {stat.value}
                </span>
                <span className="mt-1 text-xs sm:text-sm text-slate-300">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onInspectBulletin(nextBulletin)}
            className="lg:col-span-5 text-left flex items-center gap-4 bg-[#07172C]/80 hover:bg-[#0D2A4E]/90 backdrop-blur-sm border border-white/20 rounded-xl p-4 sm:p-5 transition-colors duration-150 cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
          >
            <div className="w-14 h-14 rounded-lg bg-emerald-600 text-white flex flex-col items-center justify-center shrink-0 tabular-nums">
              <span className="text-xl font-extrabold leading-none">
                {nextBulletin.dayNumber}
              </span>
              <span className="text-[11px] font-semibold tracking-wider mt-1">
                {nextBulletin.monthShort}
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 text-xs text-emerald-300 font-medium">
                <span>{getCategoryLabel(nextBulletin.category)}</span>
                <span aria-hidden="true">·</span>
                <span className="text-amber-300">{daysLabel}</span>
              </div>
              <p className="mt-0.5 text-sm sm:text-base font-bold text-white truncate">
                {nextBulletin.title}
              </p>
              <p className="mt-0.5 text-xs text-slate-300 truncate">
                {nextBulletin.displayDate}
              </p>
            </div>

            <ArrowRight
              className="w-4 h-4 text-slate-300 group-hover:text-emerald-300 group-hover:translate-x-0.5 transition-transform shrink-0"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
