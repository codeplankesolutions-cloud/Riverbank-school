import {useEffect} from 'react';
import {X} from 'lucide-react';
import {CampusNewsItem} from '../data/schoolContent';

interface NewsModalProps {
  story: CampusNewsItem | null;
  onClose: () => void;
}

export default function NewsModal({story, onClose}: NewsModalProps) {
  useEffect(() => {
    if (!story) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [story, onClose]);

  if (!story) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="news-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white text-slate-900 rounded-xl shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {story.image && (
          <div className="aspect-[16/9] bg-slate-900 overflow-hidden">
            <img
              src={story.image}
              alt={story.imageAlt || story.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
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
              <h3
                id="news-modal-title"
                className="mt-2 text-2xl font-extrabold text-slate-900 tracking-tight"
              >
                {story.title}
              </h3>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close news article"
              className="w-10 h-10 rounded-lg inline-flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-5 space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            {story.body.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-slate-100 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0A2240] hover:bg-[#0D2D54] rounded-lg transition-colors cursor-pointer"
            >
              Back to News
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
