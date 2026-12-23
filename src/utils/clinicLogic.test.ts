import test from 'node:test';
import assert from 'node:assert/strict';
import {CLINIC_REVIEWS, CLINIC_SERVICES, GALLERY_ITEMS} from '../data/clinicData';
import {
  buildMarqueeItems,
  buildReferenceCode,
  buildWhatsAppBookingUrl,
  createAppointmentConfirmation,
  filterGalleryItems,
  filterReviews,
  filterServices,
  normalizeIndianPhone,
  validateAppointmentForm,
} from './clinicLogic';

test('filterServices returns all services for All and narrows by category', () => {
  assert.equal(filterServices(CLINIC_SERVICES, 'All').length, CLINIC_SERVICES.length);
  const screening = filterServices(CLINIC_SERVICES, 'Screening & Diagnostics');
  assert.ok(screening.length >= 1);
  assert.ok(screening.every((item) => item.category === 'Screening & Diagnostics'));
});

test('filterGalleryItems narrows gallery photos by category', () => {
  assert.equal(filterGalleryItems(GALLERY_ITEMS, 'All').length, GALLERY_ITEMS.length);
  const tech = filterGalleryItems(GALLERY_ITEMS, 'Technology');
  assert.ok(tech.length >= 1);
  assert.ok(tech.every((item) => item.category === 'Technology'));
});

test('buildMarqueeItems duplicates items evenly for seamless scrolling', () => {
  const repeated = buildMarqueeItems(['a', 'b'], 4);
  assert.equal(repeated.length, 8);
  assert.deepEqual(repeated.slice(0, 4), repeated.slice(4));
  assert.deepEqual(buildMarqueeItems([]), []);
});

test('filterReviews filters verified Google reviews accurately by tag', () => {
  assert.equal(filterReviews(CLINIC_REVIEWS, 'All').length, CLINIC_REVIEWS.length);
  const rct = filterReviews(CLINIC_REVIEWS, 'RCT');
  assert.ok(rct.length >= 3);
  assert.ok(rct.every((review) => review.tags.includes('RCT')));
  const cavity = filterReviews(CLINIC_REVIEWS, 'Cavity Filling');
  assert.ok(cavity.length >= 2);
});

test('validateAppointmentForm catches empty and invalid Indian phone numbers', () => {
  const emptyErrors = validateAppointmentForm({
    name: '',
    phone: '12345',
    service: '',
    timeSlot: '',
  });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.service);
  assert.ok(emptyErrors.timeSlot);

  const validErrors = validateAppointmentForm({
    name: 'Anjali Srivastava',
    phone: '+91 94511 69888',
    service: 'Oral Cancer Screening & Diagnostics',
    timeSlot: 'Evening (4:30 PM – 7:45 PM)',
  });
  assert.deepEqual(validErrors, {});
});

test('normalizeIndianPhone strips formatting cleanly', () => {
  assert.equal(normalizeIndianPhone('+91 94511-69888'), '919451169888');
});

test('buildReferenceCode and confirmation object produce deterministic output', () => {
  assert.equal(buildReferenceCode('Puneet Mishra', 173500004219), 'DK-PM-4219');
  const confirmation = createAppointmentConfirmation(
    {
      name: '  Puneet Mishra ',
      phone: '094511 69888',
      service: 'Cavity Fillings & Restorations',
      timeSlot: 'Morning (10:00 AM – 12:30 PM)',
      notes: ' Back molar sensitivity ',
    },
    173500004219
  );
  assert.equal(confirmation.name, 'Puneet Mishra');
  assert.equal(confirmation.notes, 'Back molar sensitivity');
  assert.equal(confirmation.referenceCode, 'DK-PM-4219');

  const url = buildWhatsAppBookingUrl(confirmation);
  assert.ok(url.startsWith('https://wa.me/919451169888?text='));
  assert.ok(url.includes('DK-PM-4219'));
});
