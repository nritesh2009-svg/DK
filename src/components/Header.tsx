import {useEffect, useState} from 'react';
import {Menu, Phone, X} from 'lucide-react';
import {CLINIC_INFO} from '../data/clinicData';
import type {PageRoute} from '../utils/clinicLogic';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onOpenBooking: (preselectedService?: string) => void;
}

export function Header({currentPage, onNavigate, onOpenBooking}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (page: PageRoute, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header
      className={`clinic-header sticky top-0 z-40 w-full ${scrolled ? 'is-scrolled' : ''}`}
    >
      <div className="mx-auto flex h-[66px] max-w-[1240px] items-center justify-between gap-2 px-4 sm:gap-4 sm:px-8 lg:h-[76px] lg:gap-6">
        {/* Zone 1: New DK Logo Emblem + Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="group flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17544F] sm:gap-2.5"
          aria-label="DK Dental Clinic Home"
        >
          <span className="hover-zoom-logo relative flex h-9 w-9 shrink-0 overflow-hidden rounded-xl border border-[#0E1E2C]/20 bg-[#0B1726] shadow-sm sm:h-11 sm:w-11">
            <img
              src={CLINIC_INFO.logoImage}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-[50%_20%] scale-[2.25]"
            />
          </span>
          <span className="font-serif text-[1rem] font-semibold tracking-tight text-[#172121] transition-colors group-hover:text-[#17544F] sm:text-[1.2rem]">
            {CLINIC_INFO.shortName}
          </span>
        </button>

        {/* Zone 2: Clean Single-Line Nav Links (Desktop) */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 text-[0.8125rem] font-medium text-[#485656] lg:flex xl:gap-6"
        >
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className={`cursor-pointer whitespace-nowrap shrink-0 border-b pb-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17544F] ${
              currentPage === 'home'
                ? 'border-[#17544F] text-[#172121]'
                : 'border-transparent hover:border-[#D8C9B5] hover:text-[#172121]'
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('clinic', 'doctor-section')}
            className="cursor-pointer whitespace-nowrap shrink-0 border-b border-transparent pb-0.5 transition-colors hover:border-[#D8C9B5] hover:text-[#172121] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17544F]"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('clinic', 'services-section')}
            className={`cursor-pointer whitespace-nowrap shrink-0 border-b pb-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17544F] ${
              currentPage === 'clinic'
                ? 'border-[#17544F] text-[#172121]'
                : 'border-transparent hover:border-[#D8C9B5] hover:text-[#172121]'
            }`}
          >
            Treatments
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('clinic', 'gallery-section')}
            className="cursor-pointer whitespace-nowrap shrink-0 border-b border-transparent pb-0.5 transition-colors hover:border-[#D8C9B5] hover:text-[#172121] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17544F]"
          >
            Gallery
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('clinic', 'blog-section')}
            className="cursor-pointer whitespace-nowrap shrink-0 border-b border-transparent pb-0.5 transition-colors hover:border-[#D8C9B5] hover:text-[#172121] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17544F]"
          >
            Blog
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('clinic', 'visit-section')}
            className="cursor-pointer whitespace-nowrap shrink-0 border-b border-transparent pb-0.5 transition-colors hover:border-[#D8C9B5] hover:text-[#172121] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#17544F]"
          >
            Visit
          </button>
        </nav>

        {/* Zone 3: Persistent Call + Book Appointment Actions */}
        <div className="flex items-center gap-2 shrink-0 sm:gap-3">
          <a
            href={CLINIC_INFO.phoneHref}
            className="btn-lift hidden items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full border border-[#D8C9B5] bg-white/80 px-3.5 py-2 text-xs font-medium text-[#172121] tabular-nums hover:border-[#17544F]/40 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17544F] sm:inline-flex"
            aria-label={`Call clinic at ${CLINIC_INFO.phoneDisplay}`}
          >
            <Phone size={13} strokeWidth={1.75} className="text-[#17544F]" />
            <span>{CLINIC_INFO.phoneDisplay}</span>
          </a>
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="btn-lift cursor-pointer whitespace-nowrap shrink-0 rounded-full bg-[#17544F] px-3.5 py-2 text-xs font-medium text-white shadow-sm hover:bg-[#103F3B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17544F] sm:px-5 sm:py-2.5 sm:text-[0.8125rem]"
          >
            <span className="sm:hidden">Book</span>
            <span className="hidden sm:inline">Book Appointment</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E3E7E4] bg-white/80 text-[#172121] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17544F] sm:h-10 sm:w-10 lg:hidden"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen ? (
        <div className="border-t border-[#E3E7E4] bg-[#FAF9F6]/98 px-5 py-4 backdrop-blur-lg lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className={`min-h-[44px] cursor-pointer rounded-lg px-3 text-left text-sm font-medium transition-colors ${
                currentPage === 'home'
                  ? 'bg-[#E5F1EE] text-[#17544F]'
                  : 'text-[#172121] hover:bg-[#F2F6F5]'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('clinic', 'doctor-section')}
              className="min-h-[44px] cursor-pointer rounded-lg px-3 text-left text-sm font-medium text-[#172121] transition-colors hover:bg-[#F2F6F5]"
            >
              About &amp; Dr. Rajnish Pandey
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('clinic', 'services-section')}
              className="min-h-[44px] cursor-pointer rounded-lg px-3 text-left text-sm font-medium text-[#172121] transition-colors hover:bg-[#F2F6F5]"
            >
              Treatments &amp; FAQs
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('clinic', 'gallery-section')}
              className="min-h-[44px] cursor-pointer rounded-lg px-3 text-left text-sm font-medium text-[#172121] transition-colors hover:bg-[#F2F6F5]"
            >
              Gallery
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('clinic', 'blog-section')}
              className="min-h-[44px] cursor-pointer rounded-lg px-3 text-left text-sm font-medium text-[#172121] transition-colors hover:bg-[#F2F6F5]"
            >
              Blog &amp; Health Guides
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('clinic', 'reviews-section')}
              className="min-h-[44px] cursor-pointer rounded-lg px-3 text-left text-sm font-medium text-[#172121] transition-colors hover:bg-[#F2F6F5]"
            >
              Reviews (4.9 ★)
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('clinic', 'visit-section')}
              className="min-h-[44px] cursor-pointer rounded-lg px-3 text-left text-sm font-medium text-[#172121] transition-colors hover:bg-[#F2F6F5]"
            >
              Visit &amp; Map
            </button>
            <a
              href={CLINIC_INFO.phoneHref}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#D8C9B5] bg-white px-4 text-sm font-medium text-[#172121] tabular-nums"
            >
              <Phone size={15} className="text-[#17544F]" />
              Call {CLINIC_INFO.phoneDisplay}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
