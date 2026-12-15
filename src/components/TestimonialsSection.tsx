import {useState} from 'react';
import {ChevronLeft, ChevronRight, Quote} from 'lucide-react';
import {PARENT_TESTIMONIALS} from '../data/schoolContent';

const PROOF_METRICS = [
  {value: '98%', label: 'P8 Secondary Placement'},
  {value: '640+', label: 'Active Pupils in Nimule'},
  {value: '28', label: 'Qualified Teaching Staff'},
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = PARENT_TESTIMONIALS.length;
  const active = PARENT_TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <section className="bg-slate-50 border-y border-slate-200 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left column: header, trust metrics, and controls */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-bold tracking-wider uppercase text-emerald-700">
                Parent &amp; Alumni Voices
              </p>
              <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight text-balance">
                Trusted by Families Across Nimule
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Parents choose River Bank Primary School for consistent teaching,
                clear communication, and a warm community where children love coming to
                school.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200">
              {PROOF_METRICS.map((metric) => (
                <div key={metric.label}>
                  <p className="text-2xl font-extrabold text-[#0A2240] tabular-nums">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs text-slate-600 leading-snug">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="w-11 h-11 inline-flex items-center justify-center rounded-lg bg-white border border-slate-300 text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="w-11 h-11 inline-flex items-center justify-center rounded-lg bg-white border border-slate-300 text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <span
                className="ml-2 text-sm font-semibold text-slate-700 tabular-nums"
                aria-live="polite"
              >
                {String(activeIndex + 1).padStart(2, '0')}/
                {String(total).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* Right column: active testimonial card */}
          <div className="lg:col-span-7">
            <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-xs">
              <div className="flex items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-emerald-700 text-white font-bold flex items-center justify-center shrink-0">
                    {active.initial}
                  </div>
                  <div>
                    <p className="text-base font-bold text-slate-900">
                      {active.author}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600">{active.role}</p>
                  </div>
                </div>

                <Quote className="w-8 h-8 text-amber-400 shrink-0" aria-hidden="true" />
              </div>

              <blockquote className="text-lg sm:text-xl font-medium text-slate-800 leading-relaxed">
                “{active.quote}”
              </blockquote>

              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  {PARENT_TESTIMONIALS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`View testimonial ${idx + 1} from ${item.author}`}
                      aria-pressed={idx === activeIndex}
                      className={`h-2.5 rounded-full transition-all duration-150 cursor-pointer ${
                        idx === activeIndex
                          ? 'w-8 bg-emerald-700'
                          : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                      }`}
                    />
                  ))}
                </div>

                <span className="text-xs font-bold text-slate-400 tabular-nums">
                  {active.indexLabel}
                </span>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
