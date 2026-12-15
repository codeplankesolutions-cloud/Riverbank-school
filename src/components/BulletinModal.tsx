import {useEffect} from 'react';
import {Calendar, CheckCircle2, MapPin, Users, X} from 'lucide-react';
import {
  SchoolBulletin,
  getCategoryLabel,
  getDaysUntilLabel,
} from '../utils/schoolCalendar';

interface BulletinModalProps {
  bulletin: SchoolBulletin | null;
  referenceDateIso: string;
  onClose: () => void;
  onContactAdmissions: () => void;
}

export default function BulletinModal({
  bulletin,
  referenceDateIso,
  onClose,
  onContactAdmissions,
}: BulletinModalProps) {
  useEffect(() => {
    if (!bulletin) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [bulletin, onClose]);

  if (!bulletin) {
    return null;
  }

  const relativeTiming = getDaysUntilLabel(
    bulletin.dateIso,
    referenceDateIso,
    bulletin.endDateIso,
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="bulletin-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white text-slate-900 rounded-xl shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#0A2240] text-white px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-emerald-300">
              <span>{getCategoryLabel(bulletin.category)}</span>
              <span aria-hidden="true">·</span>
              <span className="text-amber-300 tabular-nums">{relativeTiming}</span>
            </div>
            <h3
              id="bulletin-modal-title"
              className="mt-1.5 text-xl font-bold text-white leading-snug"
            >
              {bulletin.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close notice details"
            className="w-10 h-10 rounded-lg inline-flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm bg-slate-50 border border-slate-200 rounded-lg p-4">
            <div>
              <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                <Calendar className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                Date &amp; Time
              </span>
              <p className="mt-1 font-semibold text-slate-900 tabular-nums">
                {bulletin.displayDate}
              </p>
            </div>
            <div>
              <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                <MapPin className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                Location
              </span>
              <p className="mt-1 font-medium text-slate-800">{bulletin.location}</p>
            </div>
            <div>
              <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                <Users className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                Audience
              </span>
              <p className="mt-1 font-medium text-slate-800">{bulletin.audience}</p>
            </div>
          </div>

          <div className="space-y-2.5">
            <p className="text-base font-medium text-slate-900">{bulletin.summary}</p>
            <p className="text-sm text-slate-600 leading-relaxed">{bulletin.details}</p>
          </div>

          {bulletin.actionRequired && (
            <div className="flex items-start gap-3 p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-950 text-sm">
              <CheckCircle2
                className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <span className="font-semibold">Parent Action Required: </span>
                <span>{bulletin.actionRequired}</span>
              </div>
            </div>
          )}

          <div className="pt-2 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onContactAdmissions();
              }}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors cursor-pointer"
            >
              Ask Admissions Office
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
