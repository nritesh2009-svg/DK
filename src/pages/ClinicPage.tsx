import {useEffect, useState, type CSSProperties} from 'react';
import {
  Accessibility,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  CreditCard,
  LayoutGrid,
  MapPin,
  MoveHorizontal,
  Phone,
  Plus,
  Star,
  X,
  ZoomIn,
} from 'lucide-react';
import {DoctorImageFrame} from '../components/DoctorImageFrame';
import {MaskedHeadline} from '../components/MaskedHeadline';
import {ScreeningScanIcon, TrustStarsPulse} from '../components/MotionIcons';
import {Reveal} from '../components/Reveal';
import {ReviewsMarquee} from '../components/ReviewsMarquee';
import {ServiceIcon} from '../components/ServiceIcon';
import {
  BLOG_ARTICLES,
  CLINIC_FAQS,
  CLINIC_INFO,
  CLINIC_REVIEWS,
  CLINIC_SERVICES,
  GALLERY_ITEMS,
  RATING_DISTRIBUTION,
  REVIEW_TAG_COUNTS,
  type BlogArticle,
  type GalleryCategory,
  type GalleryItem,
  type ReviewTag,
  type ServiceCategory,
} from '../data/clinicData';
import {
  filterGalleryItems,
  filterReviews,
  filterServices,
  type PageRoute,
} from '../utils/clinicLogic';
import {useDepthParallax} from '../utils/useDepthParallax';

interface ClinicPageProps {
  initialServiceCategory?: ServiceCategory;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onOpenBooking: (preselectedService?: string) => void;
}

const SERVICE_CATEGORIES: ServiceCategory[] = [
  'All',
  'Screening & Diagnostics',
  'Endodontics & Surgery',
  'Restorative & Cosmetic',
  'Urgent & Preventive',
];

const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Clinic & Care',
  'Technology',
  'Brand',
];

const REVIEW_TAGS: ReviewTag[] = [
  'All',
  'Painless Procedure',
  'Polite Doctor',
  'Hygienic Clinic',
  'Cavity Filling',
  'RCT',
];

const FAQ_COLOR_THEMES: Array<{from: string; to: string; shadow: string}> = [
  {from: '#0f5c59', to: '#1e8a84', shadow: 'rgba(15, 92, 89, 0.45)'},
  {from: '#2b3e7c', to: '#4a64b8', shadow: 'rgba(43, 62, 124, 0.45)'},
  {from: '#a33c5a', to: '#d45c7a', shadow: 'rgba(163, 60, 90, 0.42)'},
  {from: '#145b86', to: '#278cc4', shadow: 'rgba(20, 91, 134, 0.42)'},
  {from: '#146950', to: '#289e77', shadow: 'rgba(20, 105, 80, 0.42)'},
  {from: '#5b3a82', to: '#8759bc', shadow: 'rgba(91, 58, 130, 0.42)'},
  {from: '#9e571b', to: '#cf7d2b', shadow: 'rgba(158, 87, 27, 0.42)'},
  {from: '#1f3f60', to: '#3c6896', shadow: 'rgba(31, 63, 96, 0.45)'},
];

export function ClinicPage({
  initialServiceCategory = 'All',
  onNavigate,
  onOpenBooking,
}: ClinicPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>(
    initialServiceCategory
  );
  const [selectedGalleryCategory, setSelectedGalleryCategory] = useState<GalleryCategory>('All');
  const [selectedReviewTag, setSelectedReviewTag] = useState<ReviewTag>('All');
  const [reviewsView, setReviewsView] = useState<'scroll' | 'grid'>('scroll');
  const [openFaqId, setOpenFaqId] = useState<string>('');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);
  const screeningCalloutRef = useDepthParallax<HTMLDivElement>({bgMaxPx: -12, fgMaxPx: 6});

  useEffect(() => {
    setSelectedCategory(initialServiceCategory);
  }, [initialServiceCategory]);

  useEffect(() => {
    if (!lightboxItem && !activeArticle) return;
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxItem(null);
        setActiveArticle(null);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [lightboxItem, activeArticle]);

  const visibleServices = filterServices(CLINIC_SERVICES, selectedCategory);
  const visibleGallery = filterGalleryItems(GALLERY_ITEMS, selectedGalleryCategory);
  const visibleReviews = filterReviews(CLINIC_REVIEWS, selectedReviewTag);

  return (
    <div className="bg-[#FAF9F6]">
      {/* Page 2 Sub-Navigation Strip */}
      <div className="border-b border-[#E3E7E4] bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#485656] transition-colors hover:text-[#17544F]"
          >
            <ArrowLeft size={14} />
            Back to Home
          </button>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs font-medium text-[#485656]">
            <a href="#doctor-section" className="hover:text-[#17544F]">
              About
            </a>
            <a href="#services-section" className="hover:text-[#17544F]">
              Treatments
            </a>
            <a href="#faq-section" className="hover:text-[#17544F]">
              FAQ
            </a>
            <a href="#gallery-section" className="hover:text-[#17544F]">
              Gallery
            </a>
            <a href="#blog-section" className="hover:text-[#17544F]">
              Blog
            </a>
            <a href="#reviews-section" className="hover:text-[#17544F]">
              Reviews
            </a>
            <a href="#visit-section" className="hover:text-[#17544F]">
              Visit &amp; Map
            </a>
          </div>
        </div>
      </div>

      {/* 1. About — Doctor & Screening Philosophy */}
      <section
        id="doctor-section"
        className="mx-auto max-w-[1200px] scroll-mt-24 px-5 py-14 sm:px-8 lg:py-20"
      >
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal immediate className="lg:col-span-5">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <DoctorImageFrame
                src={CLINIC_INFO.doctorPortraitReal}
                alt="Dr. Rajnish Pandey at DK Dental Clinic Gorakhpur"
                aspectClass="aspect-[4/3] lg:aspect-[5/4]"
                objectPositionClass="object-[50%_14%]"
                priority
                caption={`${CLINIC_INFO.doctorName} · Lead Dentist, ${CLINIC_INFO.shortName}`}
              />
              <DoctorImageFrame
                src={CLINIC_INFO.clinicMicroscopeImage}
                alt="Dental operating microscope at DK Dental Clinic Gorakhpur"
                aspectClass="aspect-[4/3]"
                objectPositionClass="object-[22%_68%]"
                scaleClass="scale-[1.22] origin-bottom-left"
                caption="Magnification-assisted precision for root canals & oral screening"
              />
            </div>
          </Reveal>

          <Reveal immediate className="lg:col-span-7 lg:pt-2">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#17544F] uppercase">
              About Our Clinic &amp; Screening Philosophy
            </p>
            <MaskedHeadline
              as="h1"
              immediate
              className="mt-3 font-serif text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.12] font-medium tracking-[-0.015em] text-[#172121]"
            >
              {CLINIC_INFO.doctorName}
            </MaskedHeadline>
            <p className="mt-2 text-sm font-medium text-[#485656]">
              {CLINIC_INFO.name} · {CLINIC_INFO.hindiName}
            </p>

            <p className="mt-6 max-w-[62ch] text-[0.98rem] leading-[1.72] text-[#485656]">
              Patients across Gorakhpur—from first-time children to anxious adults and families
              returning from abroad—consistently highlight the same calm difference: every symptom
              is heard patiently, findings are explained in plain language, and only necessary,
              pocket-friendly treatment is recommended.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-3">
              <div className="hover-zoom-card card-rise-fill rounded-xl border border-[#E3E7E4] bg-white p-5">
                <p className="font-serif text-lg font-medium text-[#17544F]">01</p>
                <h2 className="mt-1.5 font-serif text-base font-medium text-[#172121]">
                  Listen &amp; Screen
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#485656]">
                  Unhurried evaluation including soft-tissue checks for early oral cancer signs.
                </p>
              </div>
              <div className="hover-zoom-card card-rise-fill rounded-xl border border-[#E3E7E4] bg-white p-5">
                <p className="font-serif text-lg font-medium text-[#17544F]">02</p>
                <h2 className="mt-1.5 font-serif text-base font-medium text-[#172121]">
                  Explain Clearly
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#485656]">
                  Options, sitting count, and fair expected costs discussed before starting.
                </p>
              </div>
              <div className="hover-zoom-card card-rise-fill rounded-xl border border-[#E3E7E4] bg-white p-5">
                <p className="font-serif text-lg font-medium text-[#17544F]">03</p>
                <h2 className="mt-1.5 font-serif text-base font-medium text-[#172121]">
                  Gentle Treatment
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#485656]">
                  Hygienic instrumentation and steady pain control through every step.
                </p>
              </div>
            </div>

            <div
              ref={screeningCalloutRef}
              className="group relative mt-8 overflow-hidden rounded-2xl border border-[#D8C9B5]/80 bg-[#F3EFE8]/75 p-6"
            >
              {/* Depth Layer 1: Subtle translucent optical reticle ring clipped inside callout */}
              <div
                aria-hidden="true"
                className="parallax-layer-bg pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-[#17544F]/10 bg-[radial-gradient(circle,rgba(23,84,79,0.06)_0%,rgba(23,84,79,0)_70%)]"
              />
              {/* Depth Layer 2: Foreground screening callout content */}
              <div className="parallax-layer-fg relative z-10">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/90 shadow-sm ring-1 ring-[#17544F]/12">
                    <ScreeningScanIcon size={22} className="text-[#17544F]" />
                  </span>
                  <div>
                    <MaskedHeadline
                      as="h2"
                      className="font-serif text-lg font-medium text-[#172121]"
                    >
                      Why Early Oral Cancer Screening Matters
                    </MaskedHeadline>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#485656]">
                      Early oral mucosal changes rarely hurt. A quick, painless screening helps catch
                      non-healing mouth ulcers, persistent red or white patches, jaw swellings, or
                      tobacco-related irritation early—when care is simplest and most effective.
                    </p>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenBooking('Oral Cancer Screening & Diagnostics')}
                    className="btn-lift cursor-pointer rounded-full bg-[#17544F] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#103F3B]"
                  >
                    Schedule Screening
                  </button>
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="btn-lift inline-flex items-center gap-1.5 rounded-full border border-[#D8C9B5] bg-white px-5 py-2.5 text-xs font-medium text-[#172121] tabular-nums hover:border-[#17544F]/40"
                  >
                    <Phone size={13} className="text-[#17544F]" />
                    Speak with the Clinic
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Interactive Services List */}
      <section
        id="services-section"
        className="scroll-mt-24 border-y border-[#E3E7E4] bg-[#F2F6F5]/60 py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#17544F] uppercase">
                Treatments &amp; Diagnostics
              </p>
              <h2 className="mt-2 font-serif text-[clamp(1.75rem,3vw,2.4rem)] leading-tight font-medium text-[#172121]">
                Filter by Care Area
              </h2>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter clinic treatments"
            >
              {SERVICE_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`chip-lift cursor-pointer whitespace-nowrap rounded-full border px-4 py-2 text-xs font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17544F] ${
                      isActive
                        ? 'border-[#17544F] bg-[#17544F] text-white shadow-sm'
                        : 'border-[#D8E0DD] bg-white text-[#485656] hover:border-[#17544F]/40 hover:text-[#172121]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <div
            data-testid="services-grid"
            className="mt-10 grid gap-5 md:grid-cols-2"
          >
            {visibleServices.map((service, index) => (
              <Reveal key={service.id} delayMs={(index % 4) * 55} className="h-full">
                <article
                  className="hover-zoom-card card-rise-fill card-sheen flex h-full flex-col justify-between rounded-2xl border border-[#E3E7E4] bg-white p-6"
                >
                <div>
                  <div className="flex items-center gap-3.5">
                    <ServiceIcon iconKey={service.iconKey} size="sm" />
                    <div>
                      <p className="text-xs font-medium text-[#657373]">
                        {service.code}. {service.category}
                      </p>
                      <h3 className="mt-0.5 font-serif text-lg font-medium text-[#172121]">
                        {service.title}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#485656]">{service.details}</p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#EEF1EF] pt-4">
                  <p className="text-xs text-[#657373]">
                    <span className="font-medium text-[#172121] tabular-nums">
                      {service.duration}
                    </span>
                    <span className="mx-2 text-[#C8D1CE]" aria-hidden="true">
                      ·
                    </span>
                    <span>{service.visitNote}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenBooking(service.title)}
                    className="btn-lift cursor-pointer whitespace-nowrap rounded-full border border-[#17544F]/25 bg-[#E5F1EE]/60 px-4 py-1.5 text-xs font-semibold text-[#17544F] hover:bg-[#17544F] hover:text-white"
                  >
                    Request Slot
                  </button>
                </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Clinic Info Strip + 4x2 Frequently Asked Questions (FAQ) Card Grid */}
      <section
        id="faq-section"
        className="scroll-mt-24 border-b border-[#E3E7E4] bg-[#F5F9FA]"
      >
        {/* Clinic Quick Identity Header (matching attached FAQ page layout) */}
        <div className="border-b border-[#E6ECEE] bg-white">
          <div className="mx-auto max-w-[1200px] px-5 py-8 sm:px-8">
            <h2 className="font-serif text-[clamp(1.65rem,2.8vw,2.2rem)] font-medium tracking-tight text-[#172121]">
              {CLINIC_INFO.name}
            </h2>
            <p className="mt-1.5 text-sm font-medium text-[#17544F]">
              {CLINIC_INFO.hindiName}{' '}
              <span className="mx-1.5 text-[#B4C3C1]" aria-hidden="true">
                •
              </span>{' '}
              <span className="font-normal text-[#485656]">Mohaddipur, Gorakhpur</span>
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#364242]">
              <span className="inline-flex items-center gap-1.5 text-[#8A5A00]">
                <Star size={13} fill="#D99B26" strokeWidth={0} />
                <span className="tabular-nums font-semibold">
                  {CLINIC_INFO.rating.toFixed(1)} ({CLINIC_INFO.reviewCount} reviews)
                </span>
              </span>
              <span className="text-[#C8D1CE]" aria-hidden="true">
                ·
              </span>
              <span className="text-[#17544F]">{CLINIC_INFO.hoursSummary}</span>
              <span className="text-[#C8D1CE]" aria-hidden="true">
                ·
              </span>
              <span>LGBTQ+ friendly</span>
              <span className="text-[#C8D1CE]" aria-hidden="true">
                ·
              </span>
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 text-[#172121] tabular-nums hover:text-[#17544F]"
              >
                <Phone size={12} className="text-[#17544F]" />
                {CLINIC_INFO.phoneDisplay}
              </a>
            </div>

            <p className="mt-3 flex items-start gap-1.5 text-xs text-[#485656]">
              <MapPin size={14} className="mt-0.5 shrink-0 text-[#17544F]" />
              <span>
                {CLINIC_INFO.addressLine1}, {CLINIC_INFO.addressLine2}
              </span>
            </p>
          </div>
        </div>

        {/* 4x2 FAQ Grid */}
        <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8 lg:py-16">
          <Reveal>
            <h2 className="font-serif text-[clamp(1.75rem,3vw,2.35rem)] font-medium tracking-tight text-[#172121]">
              Frequently Asked Questions (FAQ)
            </h2>
          </Reveal>

          <div
            data-testid="faq-grid"
            className="mt-8 grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {CLINIC_FAQS.map((faq, index) => {
              const isOpen = openFaqId === faq.id;
              const theme = FAQ_COLOR_THEMES[index % FAQ_COLOR_THEMES.length];
              return (
                <Reveal key={faq.id} delayMs={(index % 4) * 60}>
                  <article
                    data-faq-card={faq.id}
                    style={
                      {
                        '--faq-from': theme.from,
                        '--faq-to': theme.to,
                        '--faq-shadow': theme.shadow,
                      } as CSSProperties
                    }
                    className={`faq-colorful-card rounded-2xl border ${
                      isOpen
                        ? 'border-[#17544F]/45 shadow-[0_14px_30px_-20px_rgba(23,84,79,0.28)]'
                        : 'border-[#E3E9EC]'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      className="flex min-h-[124px] w-full cursor-pointer items-center justify-between gap-4 p-6 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white"
                    >
                      <span className="faq-question-text text-[0.94rem] leading-snug font-medium text-[#172121]">
                        {faq.question}
                      </span>
                      <span
                        className={`faq-plus-badge flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                          isOpen
                            ? 'rotate-45 bg-[#17544F] text-white'
                            : 'bg-[#E3F3F4] text-[#17544F]'
                        }`}
                        aria-hidden="true"
                      >
                        <Plus size={17} strokeWidth={2} />
                      </span>
                    </button>
                    {isOpen ? (
                      <div className="faq-answer-panel border-t border-[#EEF2F3] px-6 pt-4 pb-6 text-[0.84rem] leading-relaxed text-[#485656]">
                        {faq.answer}
                      </div>
                    ) : null}
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Clinic Gallery Section with Hover Zoom & Lightbox */}
      <section
        id="gallery-section"
        className="mx-auto max-w-[1200px] scroll-mt-24 px-5 py-16 sm:px-8 lg:py-20"
      >
        <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#17544F] uppercase">
              Clinic Gallery
            </p>
            <h2 className="mt-2 font-serif text-[clamp(1.75rem,3vw,2.35rem)] leading-tight font-medium text-[#172121]">
              Inside DK Dental Clinic
            </h2>
            <p className="mt-1.5 text-sm text-[#485656]">
              Hover to zoom in smoothly, or click any photo for a full-screen view.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter gallery photos"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const active = selectedGalleryCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedGalleryCategory(category)}
                  className={`chip-lift cursor-pointer whitespace-nowrap rounded-full border px-4 py-2 text-xs font-medium ${
                    active
                      ? 'border-[#17544F] bg-[#17544F] text-white shadow-sm'
                      : 'border-[#DCE2DF] bg-white text-[#485656] hover:border-[#17544F]/40 hover:text-[#172121]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div
          data-testid="gallery-grid"
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleGallery.map((item, index) => (
            <Reveal key={item.id} delayMs={(index % 3) * 60} className="h-full">
              <button
                type="button"
                onClick={() => setLightboxItem(item)}
                className="hover-zoom-card card-rise-fill hover-zoom-media group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E3E7E4] bg-white text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17544F]"
              >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0E1E2C]/5">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover ${item.objectPositionClass ?? 'object-center'} ${item.scaleClass ?? ''}`}
                />
                <span
                  className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#17544F] opacity-0 shadow-sm transition-opacity duration-250 group-hover:opacity-100"
                  aria-hidden="true"
                >
                  <ZoomIn size={15} />
                </span>
              </div>
              <div className="p-5">
                <p className="text-[0.72rem] font-medium text-[#17544F]">{item.category}</p>
                <h3 className="mt-1 font-serif text-base font-medium text-[#172121]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#485656]">{item.caption}</p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 5. Blog & Patient Education Guides */}
      <section
        id="blog-section"
        className="scroll-mt-24 border-y border-[#E3E7E4] bg-[#F2F6F5]/65 py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#17544F] uppercase">
              Blog &amp; Oral Health Guides
            </p>
            <h2 className="mt-2 font-serif text-[clamp(1.75rem,3vw,2.35rem)] leading-tight font-medium text-[#172121]">
              Trusted Advice from Dr. Rajnish Pandey
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#485656]">
              Plain-language articles written to help Gorakhpur families spot oral issues early and
              feel calm before dental visits.
            </p>
          </Reveal>

          <div
            data-testid="blog-grid"
            className="mt-10 grid gap-6 md:grid-cols-3"
          >
            {BLOG_ARTICLES.map((article, index) => (
              <Reveal key={article.id} delayMs={index * 70} className="h-full">
                <article
                  className="hover-zoom-card card-rise-fill hover-zoom-media flex h-full flex-col overflow-hidden rounded-2xl border border-[#E3E7E4] bg-white"
                >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#E5F1EE]">
                  <img
                    src={article.imageSrc}
                    alt={article.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover ${article.objectPositionClass ?? 'object-center'}`}
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs text-[#657373]">
                    {article.category} · {article.publishedDate} · {article.readTime}
                  </p>
                  <h3 className="mt-2.5 font-serif text-[1.15rem] leading-snug font-medium text-[#172121]">
                    {article.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#485656]">
                    {article.excerpt}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="btn-lift mt-5 inline-flex cursor-pointer items-center gap-1.5 self-start text-xs font-semibold text-[#17544F] underline-offset-4 hover:underline"
                  >
                    Read article
                    <ArrowRight size={13} />
                  </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Verified Reviews Wall — Continuous Left-to-Right Scroll + Grid Toggle */}
      <section
        id="reviews-section"
        className="scroll-mt-24 py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <Reveal>
            <div className="grid items-center gap-8 rounded-2xl border border-[#E3E7E4] bg-white p-6 sm:p-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#17544F] uppercase">
                  Verified Google Reviews
                </p>
                <div className="mt-3 flex items-baseline gap-3">
                  <span className="font-serif text-5xl font-medium text-[#172121] tabular-nums">
                    {CLINIC_INFO.rating.toFixed(1)}
                  </span>
                  <div>
                    <TrustStarsPulse
                      size={15}
                      colorClass="text-[#C68A2B]"
                      label="4.9 out of 5 stars"
                    />
                    <p className="mt-1 text-xs text-[#657373] tabular-nums">
                      Based on {CLINIC_INFO.reviewCount} patient reviews
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2 lg:col-span-8">
                {RATING_DISTRIBUTION.map((row) => (
                  <div key={row.stars} className="flex items-center gap-3 text-xs">
                    <span className="w-4 text-right font-medium text-[#485656] tabular-nums">
                      {row.stars}
                    </span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#EDF1EF]">
                      <div
                        className="h-full rounded-full bg-[#17544F]"
                        style={{width: `${row.percent}%`}}
                      />
                    </div>
                    <span className="w-10 text-right text-[#657373] tabular-nums">
                      {Math.round(row.percent)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter reviews by theme"
            >
              {REVIEW_TAGS.map((tag) => {
                const active = selectedReviewTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedReviewTag(tag)}
                    className={`chip-lift cursor-pointer whitespace-nowrap rounded-full border px-4 py-2 text-xs font-medium tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17544F] ${
                      active
                        ? 'border-[#17544F] bg-[#17544F] text-white shadow-sm'
                        : 'border-[#DCE2DF] bg-white text-[#485656] hover:border-[#17544F]/40 hover:text-[#172121]'
                    }`}
                  >
                    {tag} ({REVIEW_TAG_COUNTS[tag]})
                  </button>
                );
              })}
            </div>

            <div className="inline-flex self-start rounded-full border border-[#DCE2DF] bg-white p-1">
              <button
                type="button"
                aria-pressed={reviewsView === 'scroll'}
                onClick={() => setReviewsView('scroll')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  reviewsView === 'scroll'
                    ? 'bg-[#17544F] text-white'
                    : 'text-[#485656] hover:text-[#172121]'
                }`}
              >
                <MoveHorizontal size={13} />
                Scrolling
              </button>
              <button
                type="button"
                aria-pressed={reviewsView === 'grid'}
                onClick={() => setReviewsView('grid')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  reviewsView === 'grid'
                    ? 'bg-[#17544F] text-white'
                    : 'text-[#485656] hover:text-[#172121]'
                }`}
              >
                <LayoutGrid size={13} />
                Grid
              </button>
            </div>
          </div>

          <p className="mt-4 text-xs text-[#657373] tabular-nums">
            Showing {visibleReviews.length} selected Google{' '}
            {visibleReviews.length === 1 ? 'review' : 'reviews'}
            {selectedReviewTag !== 'All' ? ` mentioning ${selectedReviewTag}` : ''}
            {reviewsView === 'scroll' ? ' · Scrolling left to right (hover to pause)' : ''}
          </p>
        </div>

        {reviewsView === 'scroll' ? (
          <div className="mt-6">
            <ReviewsMarquee
              reviews={visibleReviews}
              showReplies
              speedSeconds={Math.max(28, visibleReviews.length * 4)}
            />
          </div>
        ) : (
          <div className="mx-auto mt-6 max-w-[1200px] px-5 sm:px-8">
            <div
              data-testid="reviews-grid"
              className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
            >
              {visibleReviews.map((review) => (
                <article
                  key={review.id}
                  className="hover-zoom-card card-rise-fill flex flex-col justify-between rounded-2xl border border-[#E3E7E4] bg-white p-6"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-semibold text-[#172121]">{review.author}</h3>
                        <p className="mt-0.5 text-xs text-[#657373]">
                          {review.badge} · {review.timeAgo}
                        </p>
                      </div>
                      <span
                        className="inline-flex shrink-0 text-[#C68A2B]"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {Array.from({length: review.rating}).map((_, idx) => (
                          <Star key={idx} size={12} fill="currentColor" strokeWidth={0} />
                        ))}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#364242]">
                      &ldquo;{review.excerpt}&rdquo;
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#EEF1EF] pt-3">
                    <p className="text-[0.72rem] font-medium text-[#17544F]">
                      {review.tags.join(' · ')}
                    </p>
                    {review.ownerReply ? (
                      <p className="mt-2 rounded-lg bg-[#F2F6F5] px-3 py-2 text-xs text-[#485656]">
                        <span className="font-semibold text-[#172121]">Clinic reply:</span>{' '}
                        {review.ownerReply}
                      </p>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 7. Visit Us & Embedded Google Map */}
      <section
        id="visit-section"
        className="scroll-mt-24 border-t border-[#E3E7E4] bg-white py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            <Reveal className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#17544F] uppercase">
                  Visit the Clinic
                </p>
                <h2 className="mt-2 font-serif text-[clamp(1.75rem,3vw,2.35rem)] leading-tight font-medium text-[#172121]">
                  Find Us in Mohaddipur, Gorakhpur
                </h2>

                <dl className="mt-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin size={17} className="mt-0.5 shrink-0 text-[#17544F]" />
                    <div>
                      <dt className="font-semibold text-[#172121]">Address</dt>
                      <dd className="mt-0.5 leading-relaxed text-[#485656]">
                        {CLINIC_INFO.addressLine1}{' '}
                        <br />
                        {CLINIC_INFO.addressLine2}
                      </dd>
                      <dd className="mt-1 text-xs text-[#657373] tabular-nums">
                        Plus Code: {CLINIC_INFO.plusCode}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock size={17} className="mt-0.5 shrink-0 text-[#17544F]" />
                    <div>
                      <dt className="font-semibold text-[#172121]">Hours</dt>
                      <dd className="mt-0.5 font-medium text-[#17544F] tabular-nums">
                        {CLINIC_INFO.hoursSummary}
                      </dd>
                      <dd className="mt-0.5 text-xs text-[#657373]">{CLINIC_INFO.holidayNote}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone size={17} className="mt-0.5 shrink-0 text-[#17544F]" />
                    <div>
                      <dt className="font-semibold text-[#172121]">Phone &amp; Appointments</dt>
                      <dd className="mt-0.5">
                        <a
                          href={CLINIC_INFO.phoneHref}
                          className="font-medium text-[#172121] tabular-nums underline-offset-4 hover:text-[#17544F] hover:underline"
                        >
                          {CLINIC_INFO.phoneDisplay}
                        </a>
                      </dd>
                      <dd className="mt-0.5 text-xs text-[#657373]">
                        Appointments recommended · Emergency calls welcomed
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-7 grid gap-2.5 border-t border-[#EEF1EF] pt-6 text-xs text-[#485656] sm:grid-cols-2">
                  <span className="inline-flex items-center gap-2">
                    <Accessibility size={14} className="text-[#17544F]" />
                    Wheelchair-accessible entrance
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Check size={14} className="text-[#17544F]" />
                    Wheelchair-accessible seating
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Check size={14} className="text-[#17544F]" />
                    On-site restroom &amp; LGBTQ+ friendly
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <CreditCard size={14} className="text-[#17544F]" />
                    Google Pay &amp; NFC payments
                  </span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="btn-lift cursor-pointer rounded-full bg-[#17544F] px-6 py-3 text-sm font-medium text-white hover:bg-[#103F3B]"
                >
                  Book Appointment
                </button>
                <a
                  href={CLINIC_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-lift inline-flex items-center gap-1.5 rounded-full border border-[#D8C9B5] bg-[#FAF9F6] px-5 py-3 text-sm font-medium text-[#172121] hover:border-[#17544F]/40"
                >
                  Get Directions
                  <ArrowUpRight size={15} className="text-[#17544F]" />
                </a>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7">
              <div className="h-full min-h-[360px] overflow-hidden rounded-2xl border border-[#E3E7E4] bg-[#F2F6F5] shadow-[0_18px_40px_-28px_rgba(23,33,33,0.22)]">
                <iframe
                  title="DK Dental Clinic and Oral Cancer Screening Centre Google Map"
                  src={CLINIC_INFO.mapEmbedUrl}
                  width="600"
                  height="450"
                  style={{border: 0}}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="h-full min-h-[360px] w-full lg:min-h-[450px]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Gallery Lightbox Modal */}
      {lightboxItem ? (
        <div
          className="modal-backdrop-enter fixed inset-0 z-50 flex items-center justify-center bg-[#0B1726]/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxItem(null);
          }}
        >
          <div className="modal-panel-enter relative w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-white shadow-2xl">
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#172121] shadow-md hover:bg-white"
              aria-label="Close gallery preview"
            >
              <X size={18} />
            </button>
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#0B1726]">
              <img
                src={lightboxItem.src}
                alt={lightboxItem.alt}
                referrerPolicy="no-referrer"
                className={`h-full w-full object-contain ${
                  lightboxItem.id === 'gal-logo' ? 'bg-[#0B1726]' : 'bg-[#F2F6F5]'
                }`}
              />
            </div>
            <div className="px-6 py-4">
              <p className="text-xs font-medium text-[#17544F]">{lightboxItem.category}</p>
              <h3 id="lightbox-title" className="mt-0.5 font-serif text-xl font-medium text-[#172121]">
                {lightboxItem.title}
              </h3>
              <p className="mt-1 text-sm text-[#485656]">{lightboxItem.caption}</p>
            </div>
          </div>
        </div>
      ) : null}

      {/* Blog Article Reader Modal */}
      {activeArticle ? (
        <div
          className="modal-backdrop-enter fixed inset-0 z-50 flex items-center justify-center bg-[#172121]/55 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveArticle(null);
          }}
        >
          <div className="modal-panel-enter relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E3E7E4] bg-[#FAF9F6] shadow-2xl">
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#172121] shadow-md hover:bg-white"
              aria-label="Close article"
            >
              <X size={18} />
            </button>
            <div className="aspect-[16/9] w-full overflow-hidden bg-[#E5F1EE]">
              <img
                src={activeArticle.imageSrc}
                alt={activeArticle.imageAlt}
                referrerPolicy="no-referrer"
                className={`h-full w-full object-cover ${activeArticle.objectPositionClass ?? 'object-center'}`}
              />
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-xs font-medium text-[#17544F]">
                {activeArticle.category} · {activeArticle.publishedDate} · {activeArticle.readTime}
              </p>
              <h3
                id="article-modal-title"
                className="mt-2 font-serif text-2xl font-medium leading-snug text-[#172121]"
              >
                {activeArticle.title}
              </h3>
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#364242]">
                {activeArticle.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
              <div className="mt-6 rounded-xl border border-[#D8E2DF] bg-white p-5">
                <p className="text-xs font-semibold tracking-wide text-[#17544F] uppercase">
                  Key Takeaways
                </p>
                <ul className="mt-3 space-y-2 text-sm text-[#364242]">
                  {activeArticle.takeaways.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check size={15} className="mt-0.5 shrink-0 text-[#17544F]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setActiveArticle(null);
                    onOpenBooking();
                  }}
                  className="btn-lift cursor-pointer rounded-full bg-[#17544F] px-6 py-2.5 text-xs font-medium text-white hover:bg-[#103F3B]"
                >
                  Book a Consultation
                </button>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="btn-lift cursor-pointer rounded-full border border-[#D8C9B5] bg-white px-5 py-2.5 text-xs font-medium text-[#172121]"
                >
                  Close Article
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
