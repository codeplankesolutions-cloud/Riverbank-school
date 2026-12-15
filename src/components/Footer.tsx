import {Mail, MapPin, Phone} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#07172C] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5 text-white">
              <svg
                width="28"
                height="28"
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
              >
                <rect width="32" height="32" rx="7" fill="#15803D" />
                <path
                  d="M6 21.5C9.5 19.5 12.5 19.5 16 21.5C19.5 23.5 22.5 23.5 26 21.5"
                  stroke="#FFFFFF"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M9 16.5L16 11.5L23 16.5"
                  stroke="#FBBF24"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div>
                <p className="font-bold text-base text-white leading-none">
                  River Bank Primary School
                </p>
                <p className="text-xs text-emerald-300 mt-1">
                  Wisdom, Integrity, Service
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              A vibrant primary learning community in Nimule, Eastern Equatoria State,
              South Sudan—preparing confident, compassionate young learners from Nursery
              through Primary 8.
            </p>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-sm font-bold text-white mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className="hover:text-emerald-300 transition-colors">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#ticker" className="hover:text-emerald-300 transition-colors">
                  Term Calendar
                </a>
              </li>
              <li>
                <a href="#academics" className="hover:text-emerald-300 transition-colors">
                  Academic Stages
                </a>
              </li>
              <li>
                <a href="#news" className="hover:text-emerald-300 transition-colors">
                  Campus News
                </a>
              </li>
              <li>
                <a
                  href="#admissions"
                  className="hover:text-emerald-300 transition-colors"
                >
                  Admissions
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-sm font-bold text-white mb-3">Stages</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#academics" className="hover:text-emerald-300 transition-colors">
                  Nursery &amp; ECD
                </a>
              </li>
              <li>
                <a href="#academics" className="hover:text-emerald-300 transition-colors">
                  Lower Primary (P1–P3)
                </a>
              </li>
              <li>
                <a href="#academics" className="hover:text-emerald-300 transition-colors">
                  Upper Primary (P4–P6)
                </a>
              </li>
              <li>
                <a href="#academics" className="hover:text-emerald-300 transition-colors">
                  Candidate (P7–P8)
                </a>
              </li>
              <li>
                <a href="#academics" className="hover:text-emerald-300 transition-colors">
                  Sports &amp; Clubs
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3 text-sm">
            <h4 className="text-sm font-bold text-white mb-3">Nimule Campus</h4>
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
              <span>Riverside Road, Nimule Town, Magwi County, South Sudan</span>
            </p>
            <p className="flex items-center gap-2 tabular-nums">
              <Phone className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
              <a
                href="tel:+211924180410"
                className="hover:text-emerald-300 transition-colors"
              >
                +211 924 180 410
              </a>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
              <a
                href="mailto:admissions@riverbanknimule.edu.ss"
                className="hover:text-emerald-300 transition-colors"
              >
                admissions@riverbanknimule.edu.ss
              </a>
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © 2026 River Bank Primary School, Nimule, South Sudan. All rights reserved.
          </p>
          <p>South Sudan National Curriculum · Nursery to Primary 8</p>
        </div>
      </div>
    </footer>
  );
}
