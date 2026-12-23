import {useEffect, useRef, useState, type FormEvent} from 'react';
import {CheckCircle2, MessageCircle, Phone, X} from 'lucide-react';
import {CLINIC_INFO, CLINIC_SERVICES, TIME_SLOTS} from '../data/clinicData';
import {
  buildWhatsAppBookingUrl,
  createAppointmentConfirmation,
  validateAppointmentForm,
  type AppointmentConfirmation,
  type ValidationErrors,
} from '../utils/clinicLogic';

interface AppointmentModalProps {
  isOpen: boolean;
  preselectedService?: string;
  onClose: () => void;
  onConfirmed?: (booking: AppointmentConfirmation) => void;
}

export function AppointmentModal({
  isOpen,
  preselectedService,
  onClose,
  onConfirmed,
}: AppointmentModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(preselectedService || CLINIC_SERVICES[0].title);
  const [timeSlot, setTimeSlot] = useState<string>(TIME_SLOTS[0]);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [confirmation, setConfirmation] = useState<AppointmentConfirmation | null>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      if (preselectedService) {
        setService(preselectedService);
      }
      setErrors({});
      setConfirmation(null);
      const timer = window.setTimeout(() => {
        nameInputRef.current?.focus();
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, preselectedService]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateAppointmentForm({
      name,
      phone,
      service,
      timeSlot,
      notes,
    });

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const booking = createAppointmentConfirmation({
      name,
      phone,
      service,
      timeSlot,
      notes,
    });

    try {
      localStorage.setItem('dk_dental_last_booking', JSON.stringify(booking));
    } catch {
      // Ignore storage quota or sandbox restrictions
    }

    setErrors({});
    setConfirmation(booking);
    onConfirmed?.(booking);
  };

  const resetAndClose = () => {
    setName('');
    setPhone('');
    setNotes('');
    setErrors({});
    setConfirmation(null);
    onClose();
  };

  return (
    <div
      className="modal-backdrop-enter fixed inset-0 z-50 flex items-center justify-center bg-[#172121]/45 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel-enter relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#E3E7E4] bg-[#FAF9F6] p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E3E7E4] bg-white text-[#485656] transition-colors hover:bg-[#F2F6F5] hover:text-[#172121] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17544F]"
          aria-label="Close appointment dialog"
        >
          <X size={18} />
        </button>

        {!confirmation ? (
          <>
            <div className="pr-10">
              <p className="text-xs font-medium text-[#17544F]">
                {CLINIC_INFO.shortName} · Mohaddipur, Gorakhpur
              </p>
              <h2
                id="booking-modal-title"
                className="mt-1.5 font-serif text-2xl font-medium tracking-tight text-[#172121]"
              >
                Request an Appointment
              </h2>
              <p className="mt-2 text-sm text-[#485656]">
                Share your preferred service and slot. Our clinic desk will confirm your visit
                promptly on phone or WhatsApp.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-xs font-semibold text-[#172121]"
                >
                  Full Name
                </label>
                <input
                  ref={nameInputRef}
                  id="booking-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({...prev, name: undefined}));
                  }}
                  placeholder="e.g. Abhishek Singh"
                  className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#172121] placeholder:text-[#8A9797] focus:outline-none focus:ring-2 ${
                    errors.name
                      ? 'border-[#A63A3A] focus:ring-[#A63A3A]/20'
                      : 'border-[#DCE2DF] focus:border-[#17544F] focus:ring-[#17544F]/15'
                  }`}
                />
                {errors.name ? (
                  <p role="alert" className="mt-1 text-xs font-medium text-[#A63A3A]">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="booking-phone"
                  className="block text-xs font-semibold text-[#172121]"
                >
                  Mobile Number
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors((prev) => ({...prev, phone: undefined}));
                  }}
                  placeholder="e.g. 98765 43210"
                  className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#172121] tabular-nums placeholder:text-[#8A9797] focus:outline-none focus:ring-2 ${
                    errors.phone
                      ? 'border-[#A63A3A] focus:ring-[#A63A3A]/20'
                      : 'border-[#DCE2DF] focus:border-[#17544F] focus:ring-[#17544F]/15'
                  }`}
                />
                {errors.phone ? (
                  <p role="alert" className="mt-1 text-xs font-medium text-[#A63A3A]">
                    {errors.phone}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="booking-service"
                  className="block text-xs font-semibold text-[#172121]"
                >
                  Preferred Service
                </label>
                <select
                  id="booking-service"
                  value={service}
                  onChange={(e) => {
                    setService(e.target.value);
                    if (errors.service) setErrors((prev) => ({...prev, service: undefined}));
                  }}
                  className="mt-1.5 w-full rounded-xl border border-[#DCE2DF] bg-white px-4 py-2.5 text-sm text-[#172121] focus:border-[#17544F] focus:outline-none focus:ring-2 focus:ring-[#17544F]/15"
                >
                  {CLINIC_SERVICES.map((item) => (
                    <option key={item.id} value={item.title}>
                      {item.title}
                    </option>
                  ))}
                  <option value="General Check-Up & Consultation">
                    General Check-Up & Consultation
                  </option>
                </select>
                {errors.service ? (
                  <p role="alert" className="mt-1 text-xs font-medium text-[#A63A3A]">
                    {errors.service}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="booking-slot"
                  className="block text-xs font-semibold text-[#172121]"
                >
                  Preferred Time Slot
                </label>
                <select
                  id="booking-slot"
                  value={timeSlot}
                  onChange={(e) => {
                    setTimeSlot(e.target.value);
                    if (errors.timeSlot) setErrors((prev) => ({...prev, timeSlot: undefined}));
                  }}
                  className="mt-1.5 w-full rounded-xl border border-[#DCE2DF] bg-white px-4 py-2.5 text-sm text-[#172121] focus:border-[#17544F] focus:outline-none focus:ring-2 focus:ring-[#17544F]/15"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="booking-notes"
                  className="block text-xs font-semibold text-[#172121]"
                >
                  Brief Note <span className="font-normal text-[#657373]">(Optional)</span>
                </label>
                <textarea
                  id="booking-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share symptoms, sensitivity, or preferred day"
                  className="mt-1.5 w-full resize-none rounded-xl border border-[#DCE2DF] bg-white px-4 py-2.5 text-sm text-[#172121] placeholder:text-[#8A9797] focus:border-[#17544F] focus:outline-none focus:ring-2 focus:ring-[#17544F]/15"
                />
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  className="btn-lift flex-1 cursor-pointer rounded-full bg-[#17544F] px-6 py-3 text-sm font-medium text-white shadow-sm hover:bg-[#103F3B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17544F]"
                >
                  Confirm Request
                </button>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="btn-lift inline-flex items-center justify-center gap-2 rounded-full border border-[#D8C9B5] bg-white px-5 py-3 text-sm font-medium text-[#172121] tabular-nums hover:border-[#17544F]/40"
                >
                  <Phone size={15} className="text-[#17544F]" />
                  Call Now
                </a>
              </div>
            </form>
          </>
        ) : (
          <div className="py-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E5F1EE] text-[#17544F]">
              <CheckCircle2 size={24} strokeWidth={1.75} />
            </div>
            <h2
              id="booking-modal-title"
              className="mt-4 font-serif text-2xl font-medium tracking-tight text-[#172121]"
            >
              Appointment Request Received
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#485656]">
              Thank you, <span className="font-semibold text-[#172121]">{confirmation.name}</span>.
              Send this summary on WhatsApp for the fastest slot confirmation from Dr. Rajnish
              Pandey&apos;s desk, or call us directly.
            </p>

            <dl className="mt-6 space-y-2.5 rounded-xl border border-[#E3E7E4] bg-white p-4 text-sm">
              <div className="flex items-center justify-between gap-4 border-b border-[#EEF1EF] pb-2">
                <dt className="text-[#657373]">Reference</dt>
                <dd className="font-semibold text-[#17544F] tabular-nums">
                  {confirmation.referenceCode}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-[#EEF1EF] pb-2">
                <dt className="text-[#657373]">Mobile</dt>
                <dd className="font-medium text-[#172121] tabular-nums">{confirmation.phone}</dd>
              </div>
              <div className="flex items-start justify-between gap-4 border-b border-[#EEF1EF] pb-2">
                <dt className="text-[#657373]">Service</dt>
                <dd className="text-right font-medium text-[#172121]">{confirmation.service}</dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-[#657373]">Preferred Slot</dt>
                <dd className="text-right font-medium text-[#172121]">{confirmation.timeSlot}</dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={buildWhatsAppBookingUrl(confirmation)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-lift inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#17544F] px-5 py-3 text-sm font-medium text-white hover:bg-[#103F3B]"
              >
                <MessageCircle size={16} />
                Send via WhatsApp
              </a>
              <button
                type="button"
                onClick={resetAndClose}
                className="btn-lift cursor-pointer rounded-full border border-[#D8C9B5] bg-white px-5 py-3 text-sm font-medium text-[#172121] hover:border-[#17544F]/40"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
