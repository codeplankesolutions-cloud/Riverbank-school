import {useEffect, useState} from 'react';
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Megaphone,
  Pause,
  Play,
} from 'lucide-react';
import {
  BulletinFilter,
  SchoolBulletin,
  filterBulletins,
  getCategoryLabel,
  getDaysUntilLabel,
  getNextBulletinIndex,
} from '../utils/schoolCalendar';

interface AnnouncementTickerProps {
  bulletins: SchoolBulletin[];
  referenceDateIso: string;
  onSelectBulletin: (bulletin: SchoolBulletin) => void;
}

const FILTER_OPTIONS: {value: BulletinFilter; label: string}[] = [
  {value: 'all', label: 'All Updates'},
  {value: 'term', label: 'School Terms'},
  {value: 'holiday', label: 'Holidays'},
  {value: 'notice', label: 'Parent Notices'},
];

export default function AnnouncementTicker({
  bulletins,
  referenceDateIso,
  onSelectBulletin,
}: AnnouncementTickerProps) {
  const [activeFilter, setActiveFilter] = useState<BulletinFilter>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });
  const [isHovered, setIsHovered] = useState(false);

  const visibleBulletins = filterBulletins(bulletins, activeFilter);
  const safeIndex =
    visibleBulletins.length > 0 ? currentIndex % visibleBulletins.length : 0;
  const activeBulletin = visibleBulletins[safeIndex];

  useEffect(() => {
    if (isPaused || isHovered || visibleBulletins.length <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) =>
        getNextBulletinIndex(prev, visibleBulletins.length, 'next'),
      );
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isPaused, isHovered, visibleBulletins.length]);

  const handleFilterChange = (nextFilter: BulletinFilter) => {
    setActiveFilter(nextFilter);
    setCurrentIndex(0);
  };

  const handleStep = (direction: 'next' | 'prev') => {
    setCurrentIndex((prev) =>
      getNextBulletinIndex(prev, visibleBulletins.length, direction),
    );
  };

  const upcomingRail = visibleBulletins.slice(0, 4);

  return (
    <section
      id="ticker"
      aria-label="Dynamic School Events and Announcements Ticker"
      className="bg-[#07172C] text-white border-b border-slate-800"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Top control row: editorial label, category filters, and playback controls */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <Megaphone className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
            <div>
              <h2 className="text-sm sm:text-base font-bold text-white tracking-tight">
                Term Calendar &amp; Parent Announcements Ticker
              </h2>
              <p className="text-xs text-slate-300">
                Upcoming 2026–2027 school terms, South Sudan holidays, and parent notices
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3">
            <div
              role="group"
              aria-label="Filter announcements by category"
              className="flex flex-wrap items-center gap-1 p-1 bg-white/10 rounded-lg"
            >
              {FILTER_OPTIONS.map((option) => {
                const isSelected = activeFilter === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleFilterChange(option.value)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-600 text-white'
                        : 'text-slate-200 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <span
                className="text-xs font-medium text-slate-300 tabular-nums mr-1"
                aria-live="polite"
              >
                {visibleBulletins.length > 0
                  ? `${safeIndex + 1}/${visibleBulletins.length}`
                  : '0/0'}
              </span>

              <button
                type="button"
                onClick={() => handleStep('prev')}
                aria-label="Previous announcement"
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={
                  isPaused ? 'Resume announcement ticker' : 'Pause announcement ticker'
                }
                aria-pressed={isPaused}
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                {isPaused ? (
                  <Play className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Pause className="w-4 h-4 text-amber-300" />
                )}
              </button>

              <button
                type="button"
                onClick={() => handleStep('next')}
                aria-label="Next announcement"
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic horizontal scrolling ticker ribbon */}
        {visibleBulletins.length > 0 && (
          <div className="py-2.5 border-b border-white/10 overflow-hidden">
            <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
              {visibleBulletins.map((item) => {
                const idx = visibleBulletins.findIndex((b) => b.id === item.id);
                const isActive = activeBulletin?.id === item.id;
                return (
                  <button
                    key={`ribbon-${item.id}`}
                    type="button"
                    onClick={() => {
                      if (idx >= 0) setCurrentIndex(idx);
                    }}
                    className={`inline-flex items-center gap-2 text-xs whitespace-nowrap shrink-0 py-1 px-2 rounded transition-colors cursor-pointer ${
                      isActive
                        ? 'text-white bg-white/15 font-semibold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <span className="font-bold text-amber-300 tabular-nums">
                      {item.dayNumber} {item.monthShort}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Active Ticker Spotlight */}
        {activeBulletin ? (
          <div
            key={activeBulletin.id}
            className="py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-opacity duration-200"
          >
            <div className="flex items-start sm:items-center gap-4 min-w-0 flex-1">
              <div className="w-14 h-14 rounded-lg bg-emerald-700 text-white flex flex-col items-center justify-center shrink-0 tabular-nums">
                <span className="text-lg font-extrabold leading-none">
                  {activeBulletin.dayNumber}
                </span>
                <span className="text-[11px] font-semibold tracking-wider mt-1">
                  {activeBulletin.monthShort}
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-300">
                  <span className="text-emerald-300 font-semibold">
                    {getCategoryLabel(activeBulletin.category)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="text-amber-300 tabular-nums">
                    {getDaysUntilLabel(
                      activeBulletin.dateIso,
                      referenceDateIso,
                      activeBulletin.endDateIso,
                    )}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeBulletin.displayDate}</span>
                </div>

                <h3 className="mt-1 text-base sm:text-lg font-bold text-white leading-snug">
                  {activeBulletin.title}
                </h3>

                <p className="mt-1 text-sm text-slate-300 line-clamp-2">
                  {activeBulletin.summary}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onSelectBulletin(activeBulletin)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Read Notice</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : (
          <div className="py-5 text-sm text-slate-300">
            No announcements match this filter.
          </div>
        )}

        {/* Quick-jump rail for immediate overview of upcoming dates */}
        <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {upcomingRail.map((item) => {
            const isCurrent = activeBulletin?.id === item.id;
            const itemIndex = visibleBulletins.findIndex((b) => b.id === item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (itemIndex >= 0) {
                    setCurrentIndex(itemIndex);
                  }
                  onSelectBulletin(item);
                }}
                className={`text-left p-3 rounded-lg border transition-colors duration-150 cursor-pointer ${
                  isCurrent
                    ? 'bg-white/12 border-emerald-400/70'
                    : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-300">
                  <span className="font-semibold text-emerald-300">
                    {getCategoryLabel(item.category)}
                  </span>
                  <span className="inline-flex items-center gap-1 tabular-nums text-amber-300">
                    <Calendar className="w-3 h-3" aria-hidden="true" />
                    {item.dayNumber} {item.monthShort}
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-semibold text-white line-clamp-1">
                  {item.title}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
