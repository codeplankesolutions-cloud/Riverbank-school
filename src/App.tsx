import {useState} from 'react';
import AcademicsSection from './components/AcademicsSection';
import AdmissionsSection from './components/AdmissionsSection';
import AnnouncementTicker from './components/AnnouncementTicker';
import BulletinModal from './components/BulletinModal';
import EventsAndNewsSection from './components/EventsAndNewsSection';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import NewsModal from './components/NewsModal';
import PillarsSection from './components/PillarsSection';
import TestimonialsSection from './components/TestimonialsSection';
import {CampusNewsItem} from './data/schoolContent';
import {
  SCHOOL_BULLETINS,
  SchoolBulletin,
  sortBulletinsByDate,
} from './utils/schoolCalendar';

const REFERENCE_DATE_ISO = '2026-12-15';

export default function App() {
  const orderedBulletins = sortBulletinsByDate(SCHOOL_BULLETINS);
  const [selectedBulletin, setSelectedBulletin] = useState<SchoolBulletin | null>(
    null,
  );
  const [selectedNews, setSelectedNews] = useState<CampusNewsItem | null>(null);
  const [preferredStage, setPreferredStage] = useState<string | undefined>(undefined);

  const scrollToAdmissions = (stageTitle?: string) => {
    if (stageTitle) {
      setPreferredStage(stageTitle);
    }
    const el = document.getElementById('admissions');
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar onApplyClick={() => scrollToAdmissions()} />

      <main className="flex-1">
        <HeroSection
          nextBulletin={orderedBulletins[0]}
          referenceDateIso={REFERENCE_DATE_ISO}
          onApplyClick={() => scrollToAdmissions()}
          onInspectBulletin={setSelectedBulletin}
        />

        <AnnouncementTicker
          bulletins={orderedBulletins}
          referenceDateIso={REFERENCE_DATE_ISO}
          onSelectBulletin={setSelectedBulletin}
        />

        <PillarsSection onBookTourClick={() => scrollToAdmissions()} />

        <AcademicsSection
          onInquireStage={(stageTitle) => scrollToAdmissions(stageTitle)}
        />

        <TestimonialsSection />

        <EventsAndNewsSection
          bulletins={orderedBulletins}
          referenceDateIso={REFERENCE_DATE_ISO}
          onInspectBulletin={setSelectedBulletin}
          onInspectNews={setSelectedNews}
        />

        <AdmissionsSection preferredStage={preferredStage} />
      </main>

      <Footer />

      <BulletinModal
        bulletin={selectedBulletin}
        referenceDateIso={REFERENCE_DATE_ISO}
        onClose={() => setSelectedBulletin(null)}
        onContactAdmissions={() => scrollToAdmissions()}
      />

      <NewsModal story={selectedNews} onClose={() => setSelectedNews(null)} />
    </div>
  );
}
