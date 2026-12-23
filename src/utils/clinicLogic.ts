import {
  CLINIC_INFO,
  type ClinicReview,
  type ClinicService,
  type GalleryCategory,
  type GalleryItem,
  type ReviewTag,
  type ServiceCategory,
} from '../data/clinicData';

export type PageRoute = 'home' | 'clinic';

export interface AppointmentInput {
  name: string;
  phone: string;
  service: string;
  timeSlot: string;
  notes?: string;
}

export interface ValidationErrors {
  name?: string;
  phone?: string;
  service?: string;
  timeSlot?: string;
}

export interface AppointmentConfirmation extends AppointmentInput {
  referenceCode: string;
  submittedAt: string;
}

export function filterServices(
  services: ClinicService[],
  category: ServiceCategory
): ClinicService[] {
  if (category === 'All') {
    return services;
  }
  return services.filter((service) => service.category === category);
}

export function filterGalleryItems(
  items: GalleryItem[],
  category: GalleryCategory
): GalleryItem[] {
  if (category === 'All') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

export function buildMarqueeItems<T>(items: T[], minItemsPerHalf = 4): T[] {
  if (items.length === 0) return [];
  let half: T[] = [...items];
  while (half.length < minItemsPerHalf) {
    half = [...half, ...items];
  }
  return [...half, ...half];
}

export function filterReviews(
  reviews: ClinicReview[],
  tag: ReviewTag
): ClinicReview[] {
  if (tag === 'All') {
    return reviews;
  }
  return reviews.filter((review) => review.tags.includes(tag));
}

export function normalizeIndianPhone(raw: string): string {
  return raw.replace(/[^\d]/g, '');
}

export function validateAppointmentForm(input: AppointmentInput): ValidationErrors {
  const errors: ValidationErrors = {};
  const trimmedName = input.name.trim();
  const digits = normalizeIndianPhone(input.phone);

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  if (digits.length < 10 || digits.length > 13) {
    errors.phone = 'Please enter a valid 10-digit mobile number.';
  }

  if (!input.service.trim()) {
    errors.service = 'Please select a preferred service.';
  }

  if (!input.timeSlot.trim()) {
    errors.timeSlot = 'Please choose a preferred time slot.';
  }

  return errors;
}

export function buildReferenceCode(seed: string, timestamp: number): string {
  const suffix = String(timestamp).slice(-4);
  const initials = seed
    .trim()
    .split(/\s+/)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')
    .slice(0, 2)
    .padEnd(2, 'D');
  return `DK-${initials}-${suffix}`;
}

export function createAppointmentConfirmation(
  input: AppointmentInput,
  nowMs: number = Date.now()
): AppointmentConfirmation {
  const cleanName = input.name.trim();
  const cleanPhone = input.phone.trim();
  const cleanNotes = input.notes?.trim() ?? '';

  return {
    name: cleanName,
    phone: cleanPhone,
    service: input.service.trim(),
    timeSlot: input.timeSlot.trim(),
    notes: cleanNotes,
    referenceCode: buildReferenceCode(cleanName, nowMs),
    submittedAt: new Date(nowMs).toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }),
  };
}

export function buildWhatsAppBookingUrl(booking: AppointmentConfirmation): string {
  const message = [
    `Hello ${CLINIC_INFO.shortName}, I would like to request an appointment.`,
    `Name: ${booking.name}`,
    `Phone: ${booking.phone}`,
    `Service: ${booking.service}`,
    `Preferred Time: ${booking.timeSlot}`,
    booking.notes ? `Notes: ${booking.notes}` : null,
    `Ref: ${booking.referenceCode}`,
  ]
    .filter(Boolean)
    .join('\n');

  return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function computeAverageRating(reviews: ClinicReview[]): number {
  if (reviews.length === 0) return CLINIC_INFO.rating;
  const total = reviews.reduce((sum, item) => sum + item.rating, 0);
  return Math.round((total / reviews.length) * 10) / 10;
}
