import {useState} from 'react';
import {ArrowRight, Calendar, ChevronDown, ChevronUp, MapPin} from 'lucide-react';
import {CAMPUS_NEWS, CampusNewsItem} from '../data/schoolContent';
import {
  SchoolBulletin,
  getCategoryLabel,
  getDaysUntilLabel,
} from '../utils/schoolCalendar';

interface EventsAndNewsSectionProps {
  bulletins: SchoolBulletin[];
  referenceDateIso: string;
  onInspectBulletin: (bulletin: SchoolBulletin) => void;
  onInspectNews: (news: CampusNewsItem) => void;
}

export default function EventsAndNewsSection({
  bulletins,
  referenceDateIso,
  onInspectBulletin,
  onInspectNews,
}: EventsAndNewsSectionProps) {
  const [showAllDates, setShowAllDates] = useState(false);

  const displayedEvents = showAllDates ? bulletins : bulletins.slice(0, 4);
  const leadNews = CAMPUS_NEWS[0];
  const secondaryNews = CAMPUS_NEWS.slice(1);

  return (
    <section id="news" className="bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Part 1: Full Upcoming School Term & Holiday Calendar */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200">
            <div>
              <p className="text-xs font-bold tracking-wider uppercase text-emerald-700">
                Mark Your Calendar
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Upcoming Terms, Holidays &amp; Notices
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setShowAllDates((prev) => !prev)}
              aria-expanded={showAllDates}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>
                {showAllDates
                  ? 'Show Top 4 Dates'
                  : `View All ${bulletins.length} Dates`}
              </span>
              {showAllDates ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            {displayedEvents.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onInspectBulletin(item)}
                className="text-left flex items-start gap-4 p-5 rounded-xl bg-slate-50/70 hover:bg-emerald-50/50 border border-slate-200 hover:border-emerald-300 transition-colors duration-150 cursor-pointer group"
              >
                <div
                  className={`w-14 h-14 rounded-lg flex flex-col items-center justify-center shrink-0 tabular-nums text-white ${
                    idx === 0 ? 'bg-emerald-700' : 'bg-[#0A2240]'
                  }`}
                >
                  <span className="text-xl font-extrabold leading-none">
                    {item.dayNumber}
                  </span>
                  <span className="text-[11px] font-semibold tracking-wider mt-1">
                    {item.monthShort}
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                    <span className="font-semibold text-emerald-700">
                      {getCategoryLabel(item.category)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-amber-700 font-semibold tabular-nums">
                      {getDaysUntilLabel(
                        item.dateIso,
                        referenceDateIso,
                        item.endDateIso,
                      )}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3" aria-hidden="true" />
                      {item.displayDate}
                    </span>
                  </div>

                  <h3 className="mt-1 text-base sm:text-lg font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-sm text-slate-600 line-clamp-2">
                    {item.summary}
                  </p>

                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-500">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                    <span>{item.location}</span>
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Part 2: Campus News & Stories */}
        <div>
          <div className="pb-6 border-b border-slate-200">
            <p className="text-xs font-bold tracking-wider uppercase text-emerald-700">
              Latest from Nimule
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Campus News &amp; Community Stories
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Lead photographic story */}
            <article className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between">
              <div>
                <div className="aspect-[16/9] bg-gradient-to-br from-emerald-900 to-slate-900 overflow-hidden">
                  {leadNews.image && (
                    <img
                      src={leadNews.image}
                      alt={leadNews.imageAlt || leadNews.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>

                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium">
                    <span className="font-semibold text-emerald-700">
                      {leadNews.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{leadNews.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadNews.readTime}</span>
                  </div>

                  <h3 className="mt-2.5 text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                    {leadNews.title}
                  </h3>

                  <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {leadNews.summary}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-8 pb-6">
                <button
                  type="button"
                  onClick={() => onInspectNews(leadNews)}
                  className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-800 cursor-pointer"
                >
                  <span>Read Full Story</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* Secondary typographic editorial cards */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {secondaryNews.map((story) => (
                <article
                  key={story.id}
                  className="flex-1 bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 flex flex-col justify-between hover:border-emerald-300 transition-colors duration-150"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium">
                      <span className="font-semibold text-emerald-700">
                        {story.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{story.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{story.readTime}</span>
                    </div>

                    <h3 className="mt-2.5 text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                      {story.title}
                    </h3>

                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {story.summary}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => onInspectNews(story)}
                      className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-800 cursor-pointer"
                    >
                      <span>Read Full Story</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
