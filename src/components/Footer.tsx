import {ArrowUpRight, Phone} from 'lucide-react';
import {CLINIC_INFO} from '../data/clinicData';
import type {PageRoute} from '../utils/clinicLogic';

interface FooterProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onOpenBooking: (preselectedService?: string) => void;
}

export function Footer({currentPage, onNavigate, onOpenBooking}: FooterProps) {
  return (
    <footer className="border-t border-[#E3E7E4] bg-[#F2F6F5]">
      <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <div className="flex items-center gap-4">
              <div className="hover-zoom-logo w-24 shrink-0 overflow-hidden rounded-xl border border-[#172A3A] bg-[#0B1726] shadow-sm sm:w-28">
                <img
                  src={CLINIC_INFO.logoImage}
                  alt="DK Dental Clinic and Oral Cancer Screening Centre logo"
                  referrerPolicy="no-referrer"
                  className="aspect-[16/10] w-full object-cover object-center"
                />
              </div>
              <div>
                <h2 className="font-serif text-lg font-medium leading-snug tracking-tight text-[#172121]">
                  {CLINIC_INFO.name}
                </h2>
                <p className="mt-1 font-sans text-sm font-medium text-[#17544F]">
                  {CLINIC_INFO.hindiName}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#485656]">
              Led by {CLINIC_INFO.doctorName}. Calm, hygienic dental care and early oral cancer
              screening for families in Mohaddipur, Gorakhpur.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={CLINIC_INFO.phoneHref}
                className="btn-lift inline-flex items-center gap-2 rounded-full border border-[#D8C9B5] bg-white px-4 py-2 text-xs font-medium text-[#172121] tabular-nums hover:border-[#17544F]/40"
              >
                <Phone size={13} className="text-[#17544F]" />
                {CLINIC_INFO.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="btn-lift cursor-pointer rounded-full bg-[#17544F] px-4 py-2 text-xs font-medium text-white hover:bg-[#103F3B]"
              >
                Book Appointment
              </button>
            </div>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-wide text-[#172121]">Clinic Address</p>
            <p className="mt-3 text-sm leading-relaxed text-[#485656]">
              {CLINIC_INFO.addressLine1}{' '}
              <br />
              {CLINIC_INFO.addressLine2}
            </p>
            <p className="mt-2 text-xs text-[#657373] tabular-nums">
              {CLINIC_INFO.plusCode} · {CLINIC_INFO.hoursSummary}
            </p>
            <a
              href={CLINIC_INFO.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#17544F] underline-offset-4 hover:underline"
            >
              Open in Google Maps
              <ArrowUpRight size={13} />
            </a>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-wide text-[#172121]">Explore</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#485656] md:grid-cols-1">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className={`cursor-pointer transition-colors hover:text-[#172121] ${
                    currentPage === 'home' ? 'font-medium text-[#17544F]' : ''
                  }`}
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('clinic', 'doctor-section')}
                  className="cursor-pointer transition-colors hover:text-[#172121]"
                >
                  About Dr. Pandey
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('clinic', 'services-section')}
                  className="cursor-pointer transition-colors hover:text-[#172121]"
                >
                  Treatments &amp; FAQs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('clinic', 'gallery-section')}
                  className="cursor-pointer transition-colors hover:text-[#172121]"
                >
                  Gallery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('clinic', 'blog-section')}
                  className="cursor-pointer transition-colors hover:text-[#172121]"
                >
                  Blog &amp; Guides
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('clinic', 'visit-section')}
                  className="cursor-pointer transition-colors hover:text-[#172121]"
                >
                  Location &amp; Map
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#D8E0DD] pt-6 text-xs text-[#657373] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {CLINIC_INFO.shortName} · Gorakhpur
          </p>
          <p>{CLINIC_INFO.holidayNote}</p>
        </div>
      </div>
    </footer>
  );
}
