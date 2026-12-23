import {useCallback, useEffect, useState} from 'react';
import {CheckCircle2, X} from 'lucide-react';
import {AppointmentModal} from './components/AppointmentModal';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import type {ServiceCategory} from './data/clinicData';
import {ClinicPage} from './pages/ClinicPage';
import {HomePage} from './pages/HomePage';
import type {AppointmentConfirmation, PageRoute} from './utils/clinicLogic';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [transitionDir, setTransitionDir] = useState<'forward' | 'back'>('forward');
  const [pageKey, setPageKey] = useState(0);
  const [clinicServiceCategory, setClinicServiceCategory] = useState<ServiceCategory>('All');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [latestBooking, setLatestBooking] = useState<AppointmentConfirmation | null>(null);
  const [showBanner, setShowBanner] = useState(false);

  const handleNavigate = useCallback(
    (page: PageRoute, sectionId?: string, serviceCategory?: ServiceCategory) => {
      if (serviceCategory) {
        setClinicServiceCategory(serviceCategory);
      }

      if (page !== currentPage) {
        setTransitionDir(page === 'clinic' ? 'forward' : 'back');
        setCurrentPage(page);
        setPageKey((prev) => prev + 1);
      }

      window.setTimeout(() => {
        if (sectionId) {
          const target = document.getElementById(sectionId);
          if (target) {
            target.scrollIntoView({behavior: 'smooth', block: 'start'});
            return;
          }
        }
        window.scrollTo({top: 0, behavior: 'smooth'});
      }, page !== currentPage ? 60 : 0);
    },
    [currentPage]
  );

  const handleOpenBooking = useCallback((service?: string) => {
    setPreselectedService(service);
    setBookingOpen(true);
  }, []);

  const handleBookingConfirmed = useCallback((booking: AppointmentConfirmation) => {
    setLatestBooking(booking);
    setShowBanner(true);
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'clinic' || hash.endsWith('-section')) {
        setCurrentPage('clinic');
        if (hash.endsWith('-section')) {
          window.setTimeout(() => {
            document.getElementById(hash)?.scrollIntoView({behavior: 'smooth', block: 'start'});
          }, 120);
        }
      } else if (hash === 'home') {
        setCurrentPage('home');
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#172121]">
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenBooking={handleOpenBooking}
      />

      {showBanner && latestBooking ? (
        <div
          role="status"
          className="border-b border-[#CFE0DC] bg-[#E5F1EE] px-5 py-2.5 text-xs text-[#11423E] sm:px-8"
        >
          <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4">
            <p className="inline-flex items-center gap-2 font-medium">
              <CheckCircle2 size={14} className="shrink-0 text-[#17544F]" />
              <span>
                Latest appointment request saved ({latestBooking.referenceCode}) ·{' '}
                {latestBooking.service} · {latestBooking.timeSlot}
              </span>
            </p>
            <button
              type="button"
              onClick={() => setShowBanner(false)}
              className="cursor-pointer rounded p-1 text-[#17544F] hover:bg-white/60"
              aria-label="Dismiss appointment confirmation banner"
            >
              <X size={14} />
            </button>
          </div>
        </div>
      ) : null}

      <main className="overflow-x-clip">
        <div
          key={pageKey}
          className={
            pageKey === 0
              ? ''
              : transitionDir === 'forward'
                ? 'page-transition-forward'
                : 'page-transition-back'
          }
        >
          {currentPage === 'home' ? (
            <HomePage onNavigate={handleNavigate} onOpenBooking={handleOpenBooking} />
          ) : (
            <ClinicPage
              initialServiceCategory={clinicServiceCategory}
              onNavigate={handleNavigate}
              onOpenBooking={handleOpenBooking}
            />
          )}
        </div>
      </main>

      <Footer
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenBooking={handleOpenBooking}
      />

      <AppointmentModal
        isOpen={bookingOpen}
        preselectedService={preselectedService}
        onClose={() => setBookingOpen(false)}
        onConfirmed={handleBookingConfirmed}
      />
    </div>
  );
}
