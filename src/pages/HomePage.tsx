import {
  Accessibility,
  ArrowRight,
  Clock,
  CreditCard,
  MapPin,
  Phone,
} from 'lucide-react';
import {DoctorImageFrame} from '../components/DoctorImageFrame';
import {MaskedHeadline} from '../components/MaskedHeadline';
import {
  HygieneShieldIcon,
  ScreeningScanIcon,
  TrustStarsPulse,
} from '../components/MotionIcons';
import {Reveal} from '../components/Reveal';
import {ReviewsMarquee} from '../components/ReviewsMarquee';
import {ServiceIcon} from '../components/ServiceIcon';
import {
  CLINIC_INFO,
  CLINIC_REVIEWS,
  CLINIC_SERVICES,
  type ServiceCategory,
} from '../data/clinicData';
import type {PageRoute} from '../utils/clinicLogic';
import {useDepthParallax} from '../utils/useDepthParallax';

interface HomePageProps {
  onNavigate: (page: PageRoute, sectionId?: string, serviceCategory?: ServiceCategory) => void;
  onOpenBooking: (preselectedService?: string) => void;
}

const FEATURED_SERVICES = CLINIC_SERVICES.filter((service) => service.featured);

export function HomePage({onNavigate, onOpenBooking}: HomePageProps) {
  const heroParallaxRef = useDepthParallax<HTMLElement>({bgMaxPx: -18, fgMaxPx: 12});

  return (
    <div className="bg-[#FAF9F6]">
      {/* 1. Hero Section — Full-Bleed Dark Modern Gradient Asymmetric Split */}
      <section
        ref={heroParallaxRef}
        className="hero-modern-gradient relative w-full overflow-hidden"
      >
        {/* Depth Layer 1: Subtle ambient blue optical glow (drifts opposite to scroll, zero texture) */}
        <div
          aria-hidden="true"
          className="parallax-layer-bg pointer-events-none absolute -top-24 -left-16 h-[340px] w-[480px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(59,158,240,0.16)_0%,rgba(59,158,240,0)_70%)]"
        />
        <div
          aria-hidden="true"
          className="parallax-layer-bg pointer-events-none absolute right-[-6rem] bottom-[-7rem] h-[300px] w-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(116,104,196,0.12)_0%,rgba(42,40,78,0)_72%)]"
        />

        <div className="relative z-10 mx-auto max-w-[1200px] px-5 pt-10 pb-14 sm:px-8 lg:pt-16 lg:pb-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col justify-center lg:col-span-5">
              <Reveal immediate>
                <p className="text-xs font-medium tracking-wide text-[#9BD4E8] sm:text-[0.8125rem]">
                  <span className="font-sans">{CLINIC_INFO.hindiName}</span>{' '}
                  <span className="mx-1.5 text-white/35" aria-hidden="true">
                    ·
                  </span>{' '}
                  <span className="text-white/85">Mohaddipur, Gorakhpur</span>
                </p>

                <MaskedHeadline
                  as="h1"
                  immediate
                  className="mt-4 font-serif text-[clamp(2.25rem,4.1vw,3.5rem)] leading-[1.09] font-medium tracking-[-0.015em] text-white"
                >
                  Gentle Dentistry &amp; Oral Cancer Screening in Gorakhpur
                </MaskedHeadline>

                <p className="mt-5 max-w-[54ch] text-[1.02rem] leading-[1.68] text-white/82">
                  Calm, hygienic dental care led by{' '}
                  <strong className="font-semibold text-white">{CLINIC_INFO.doctorName}</strong>.
                  Every diagnosis is explained step by step before treatment begins—with painless
                  procedures, one-sitting RCT, and early oral cancer screening under one roof.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={() => onOpenBooking()}
                    className="btn-lift cursor-pointer whitespace-nowrap shrink-0 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#0c243c] shadow-[0_12px_28px_-14px_rgba(0,0,0,0.5)] hover:bg-[#EAF4F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Book Appointment
                  </button>
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="btn-lift inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-full border border-white/25 bg-white/8 px-6 py-3.5 text-sm font-medium text-white tabular-nums backdrop-blur-sm hover:border-white/45 hover:bg-white/14 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <Phone size={15} strokeWidth={1.75} className="text-[#8BD3E6]" />
                    <span>Call {CLINIC_INFO.phoneDisplay}</span>
                  </a>
                </div>

                {/* Claim-adjacent Trust Summary (unboxed editorial typography) */}
                <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/15 pt-5 text-sm text-white/80">
                  <button
                    type="button"
                    onClick={() => onNavigate('clinic', 'reviews-section')}
                    className="group inline-flex cursor-pointer items-center gap-2 transition-colors hover:text-white"
                  >
                    <TrustStarsPulse size={14} colorClass="text-[#F4C465]" label="4.9 out of 5 stars" />
                    <span className="font-semibold text-white tabular-nums">
                      {CLINIC_INFO.rating.toFixed(1)}
                    </span>
                    <span className="tabular-nums underline-offset-4 group-hover:underline">
                      ({CLINIC_INFO.reviewCount} Google Reviews)
                    </span>
                  </button>
                  <span className="hidden text-white/30 sm:inline" aria-hidden="true">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/80">
                    <Clock size={13} className="text-[#8BD3E6]" />
                    {CLINIC_INFO.hoursSummary}
                  </span>
                </div>
              </Reveal>
            </div>

            {/* Depth Layer 2: Foreground portrait frame with gentle vertical parallax */}
            <div className="parallax-layer-fg lg:col-span-7">
              <Reveal immediate>
                <DoctorImageFrame
                  src={CLINIC_INFO.heroDoctorImage}
                  alt="Dr. Rajnish Pandey inside DK Dental Clinic and Oral Cancer Screening Centre in Gorakhpur"
                  aspectClass="aspect-[16/9]"
                  objectPositionClass="object-[18%_20%]"
                  priority
                  className="border-white/15 shadow-[0_28px_60px_-28px_rgba(4,12,24,0.65)]"
                  caption={`${CLINIC_INFO.doctorName} · ${CLINIC_INFO.name}`}
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust & Highlights Strip */}
      <section
        aria-label="Clinic highlights and accessibility"
        className="border-y border-[#E3E7E4] bg-white"
      >
        <div className="mx-auto max-w-[1200px] px-5 py-7 sm:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Reveal delayMs={0}>
              <div className="card-rise-fill group flex items-start gap-3 rounded-xl px-3.5 py-3 transition-transform duration-300 ease-out hover:-translate-y-1">
                <HygieneShieldIcon size={21} className="mt-0.5 shrink-0 text-[#17544F]" />
                <div>
                  <p className="text-sm font-semibold text-[#172121]">Painless &amp; Hygienic Care</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#657373]">
                    One-sitting RCT, cavity fillings &amp; gentle extractions
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={65}>
              <div className="card-rise-fill group flex items-start gap-3 rounded-xl px-3.5 py-3 transition-transform duration-300 ease-out hover:-translate-y-1">
                <ScreeningScanIcon size={21} className="mt-0.5 shrink-0 text-[#17544F]" />
                <div>
                  <p className="text-sm font-semibold text-[#172121]">Screening &amp; Urgent Care</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#657373]">
                    Oral cancer screening, cosmetic dentistry &amp; emergencies
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={130}>
              <div className="card-rise-fill group flex items-start gap-3 rounded-xl px-3.5 py-3 transition-transform duration-300 ease-out hover:-translate-y-1">
                <Accessibility
                  size={18}
                  strokeWidth={1.6}
                  className="mt-0.5 shrink-0 text-[#17544F]"
                />
                <div>
                  <p className="text-sm font-semibold text-[#172121]">Accessible &amp; Welcoming</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#657373]">
                    Wheelchair entrance &amp; seating · Restroom · LGBTQ+ friendly
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={195}>
              <div className="card-rise-fill group flex items-start gap-3 rounded-xl px-3.5 py-3 transition-transform duration-300 ease-out hover:-translate-y-1">
                <CreditCard size={18} strokeWidth={1.6} className="mt-0.5 shrink-0 text-[#17544F]" />
                <div>
                  <p className="text-sm font-semibold text-[#172121]">Simple Digital Payments</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#657373]">
                    Google Pay, NFC mobile payments &amp; transparent fees
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Signature Services Preview — Inspired by calm teal editorial cards */}
      <section className="bg-gradient-to-b from-[#FAF9F6] via-[#F2F6F5]/65 to-[#FAF9F6] py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#17544F] uppercase">
              Our Services
            </p>
            <MaskedHeadline
              as="h2"
              className="mt-3 font-serif text-[clamp(1.85rem,3.2vw,2.75rem)] leading-[1.15] font-medium tracking-[-0.015em] text-[#172121]"
            >
              Comprehensive Dental Care, Designed for Your Comfort.
            </MaskedHeadline>
            <p className="mt-4 text-[0.975rem] leading-relaxed text-[#485656]">
              Modern, gentle, and patient-centered treatments tailored to families across Gorakhpur.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {FEATURED_SERVICES.map((service, index) => (
              <Reveal key={service.id} delayMs={index * 65} className="h-full">
                <button
                  type="button"
                  onClick={() => onNavigate('clinic', 'services-section', service.category)}
                  className="hover-zoom-card card-rise-fill card-sheen group flex h-full w-full cursor-pointer flex-col rounded-2xl border border-[#E3E7E4] bg-white p-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17544F]"
                >
                  <div className="flex flex-col items-center text-center pt-1 pb-4">
                    <ServiceIcon iconKey={service.iconKey} size="md" />
                    <p className="mt-4 text-[0.72rem] font-semibold tracking-[0.06em] text-[#172121] uppercase">
                      {service.shortTitle}
                    </p>
                  </div>

                  {/* Subtle warm sand editorial divider matching visual reference */}
                  <div className="h-[3px] w-full rounded-full bg-[#D8C9B5]/80" aria-hidden="true" />

                  <div className="mt-4 flex flex-1 flex-col">
                    <h3 className="font-serif text-[1.06rem] leading-snug font-medium text-[#172121]">
                      {service.id === 'oral-cancer-screening'
                        ? 'Oral Cancer Screening'
                        : service.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-[0.8125rem] leading-relaxed text-[#485656]">
                      {service.summary}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#17544F]">
                      Learn more
                      <ArrowRight
                        size={13}
                        className="transition-transform duration-250 group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>

          <Reveal delayMs={120} className="mt-10 text-center">
            <button
              type="button"
              onClick={() => onNavigate('clinic', 'services-section', 'All')}
              className="btn-lift inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D8C9B5] bg-white px-6 py-2.5 text-sm font-medium text-[#172121] hover:border-[#17544F]/40"
            >
              Explore All Treatments, FAQs &amp; Screening Guide
              <ArrowRight size={15} className="text-[#17544F]" />
            </button>
          </Reveal>
        </div>
      </section>

      {/* 4. Patient Love Preview — Smooth Left-to-Right Scrolling Marquee */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#17544F] uppercase">
                Patient Trust
              </p>
              <MaskedHeadline
                as="h2"
                className="mt-2 font-serif text-[clamp(1.75rem,3vw,2.35rem)] leading-tight font-medium tracking-[-0.015em] text-[#172121]"
              >
                Why 156+ Gorakhpur Patients Rate Us 4.9 ★
              </MaskedHeadline>
              <p className="mt-1.5 text-xs text-[#657373]">
                Verified Google reviews scroll smoothly left to right — hover over any card to pause and zoom in.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('clinic', 'reviews-section')}
              className="btn-lift inline-flex cursor-pointer items-center gap-1.5 self-start text-sm font-medium text-[#17544F] underline-offset-4 hover:underline sm:self-auto"
            >
              Filter all verified reviews
              <ArrowRight size={15} />
            </button>
          </Reveal>
        </div>

        <div className="mt-8">
          <ReviewsMarquee reviews={CLINIC_REVIEWS} showReplies={false} speedSeconds={68} />
        </div>
      </section>

      {/* 5. Visit & Booking Callout Band */}
      <section className="mx-auto max-w-[1200px] px-5 pb-20 sm:px-8 lg:pb-24">
        <Reveal>
          <div className="rounded-2xl border border-[#D8E2DF] bg-[#17544F] px-6 py-10 text-white sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-12 lg:py-12">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-wide text-[#CFE3DF]">
                Mohaddipur · Kanchanpur Tower
              </p>
              <MaskedHeadline
                as="h2"
                className="mt-2 font-serif text-[clamp(1.6rem,2.6vw,2.15rem)] leading-tight font-medium text-white"
              >
                Calm, transparent dental visits without the wait.
              </MaskedHeadline>
              <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm leading-relaxed text-[#DCEBE8]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={14} className="shrink-0 text-[#B8D7D1]" />
                  Near Chawla Restaurant &amp; Party Hall, Gorakhpur 273009
                </span>
                <span className="hidden text-[#8FB5AE] sm:inline" aria-hidden="true">
                  ·
                </span>
                <span>{CLINIC_INFO.hoursSummary}</span>
              </p>
              <p className="mt-1.5 text-xs text-[#C7DDD9]">{CLINIC_INFO.holidayNote}</p>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="btn-lift cursor-pointer whitespace-nowrap rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#17544F] hover:bg-[#F2F6F5]"
              >
                Book Appointment
              </button>
              <button
                type="button"
                onClick={() => onNavigate('clinic', 'visit-section')}
                className="btn-lift inline-flex cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/35 px-6 py-3 text-sm font-medium text-white hover:bg-white/10"
              >
                View Map &amp; Details
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
