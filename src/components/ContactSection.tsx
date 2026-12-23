import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { ALL_BOOKING_SERVICES, CLINIC_INFO } from '../data/cardiologyData';

interface ContactSectionProps {
  preselectedService?: string;
}

interface FormState {
  name: string;
  phone: string;
  service: string;
  date: string;
  message: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedService,
}) => {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    service: preselectedService || ALL_BOOKING_SERVICES[0],
    date: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const validate = () => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter the patient or family member name.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
    }
    if (!form.service) {
      nextErrors.service = 'Please select a consultation or service.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const lines = [
      `Hello Aarogya Heart & Vascular Centre,`,
      `I would like to request an appointment:`,
      ``,
      `• Name: ${form.name.trim()}`,
      `• Phone/WhatsApp: ${form.phone.trim()}`,
      `• Service: ${form.service}`,
      form.date ? `• Preferred Date: ${form.date}` : null,
      form.message.trim() ? `• Notes: ${form.message.trim()}` : null,
    ].filter(Boolean);

    const url = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      className="border-t border-moss/70 bg-linen py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-deep">
            Contact &amp; Appointment Request
          </span>
          <h2 className="mt-2 font-display text-3xl font-medium leading-tight text-pine sm:text-4xl lg:text-[2.75rem]">
            Plan your visit with{' '}
            <span className="italic text-eucalyptus">calm convenience.</span>
          </h2>
          <p className="mt-2 text-sm text-slate-green sm:text-[15px]">
            Reach our Civil Lines reception directly or send a pre-filled WhatsApp request for rapid
            slot confirmation.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Clinic Details & Map Card */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="rounded-[1.6rem] border border-moss bg-alabaster p-6 shadow-[var(--shadow-card)]">
              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-celadon text-eucalyptus">
                    <MapPin className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gold-deep">
                      Clinic Address
                    </p>
                    <p className="mt-1 text-sm font-medium text-pine">
                      {CLINIC_INFO.address}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-green">
                      {CLINIC_INFO.landmark}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 border-t border-moss/70 pt-4 sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-celadon text-eucalyptus">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-green">
                        Reception
                      </p>
                      <a
                        href={CLINIC_INFO.phoneHref}
                        className="text-sm font-semibold text-pine hover:text-eucalyptus tabular-nums"
                      >
                        {CLINIC_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-celadon text-eucalyptus">
                      <MessageCircle className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-green">
                        WhatsApp Desk
                      </p>
                      <a
                        href={`https://wa.me/${CLINIC_INFO.whatsappNumber}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-semibold text-pine hover:text-eucalyptus tabular-nums"
                      >
                        {CLINIC_INFO.whatsappDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-emergency/25 bg-emergency-soft p-3.5">
                  <AlertTriangle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emergency" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-emergency">
                      24×7 Cardiac Emergency Line
                    </p>
                    <a
                      href={CLINIC_INFO.emergencyHref}
                      className="text-sm font-bold text-pine hover:text-emergency tabular-nums"
                    >
                      {CLINIC_INFO.emergencyDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-moss/70 pt-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-celadon text-eucalyptus">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-green">
                      Email
                    </p>
                    <a
                      href={`mailto:${CLINIC_INFO.email}`}
                      className="text-sm font-medium text-pine hover:text-eucalyptus"
                    >
                      {CLINIC_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-moss/70 pt-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-celadon text-eucalyptus">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div className="w-full space-y-1">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-slate-green">
                      Opening Hours
                    </p>
                    {CLINIC_INFO.hoursFull.map((row) => (
                      <div
                        key={row.day}
                        className="flex flex-wrap items-baseline justify-between gap-2 text-xs"
                      >
                        <span className="font-medium text-pine">{row.day}</span>
                        <span className="text-slate-green">{row.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Map Placeholder Card */}
            <div className="relative overflow-hidden rounded-[1.5rem] border border-moss bg-celadon/80 p-6 shadow-[var(--shadow-card)]">
              <div className="botanical-grid absolute inset-0 opacity-90" />
              <div className="relative z-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-moss bg-alabaster px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-eucalyptus">
                    <MapPin className="h-3 w-3 text-gold-deep" />
                    Interactive Map
                  </span>
                  <p className="mt-2 font-display text-xl font-semibold text-pine">
                    {CLINIC_INFO.addressLine1}
                  </p>
                  <p className="text-xs text-slate-green">
                    {CLINIC_INFO.addressLine2} · Easy parking &amp; wheelchair ramp
                  </p>
                </div>
                <a
                  href={CLINIC_INFO.mapsEmbedUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-forest px-4 py-2 text-xs font-semibold text-cream transition hover:bg-eucalyptus"
                >
                  Open in Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive WhatsApp Booking Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[1.6rem] border border-moss bg-alabaster p-6 shadow-[var(--shadow-soft)] sm:p-8"
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-moss/70 pb-4">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-pine sm:text-3xl">
                    Book via WhatsApp
                  </h3>
                  <p className="text-xs text-slate-green">
                    Submit your details to open a pre-filled booking message with our front desk.
                  </p>
                </div>
                <span className="rounded-full bg-celadon px-3 py-1 text-[11px] font-semibold text-eucalyptus">
                  Avg. reply under 10 mins
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold text-pine"
                  >
                    Patient / Caller Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g., Ramesh Kulkarni"
                    className="w-full rounded-xl border border-moss bg-cream px-3.5 py-2.5 text-sm text-pine placeholder:text-slate-green/60 transition focus:border-eucalyptus focus:bg-alabaster focus:outline-none"
                  />
                  {errors.name ? (
                    <p className="mt-1 text-xs text-emergency">{errors.name}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-1.5 block text-xs font-semibold text-pine"
                  >
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full rounded-xl border border-moss bg-cream px-3.5 py-2.5 text-sm text-pine placeholder:text-slate-green/60 transition focus:border-eucalyptus focus:bg-alabaster focus:outline-none"
                  />
                  {errors.phone ? (
                    <p className="mt-1 text-xs text-emergency">{errors.phone}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="mb-1.5 block text-xs font-semibold text-pine"
                  >
                    Consultation / Service *
                  </label>
                  <select
                    id="contact-service"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full rounded-xl border border-moss bg-cream px-3.5 py-2.5 text-sm text-pine transition focus:border-eucalyptus focus:bg-alabaster focus:outline-none"
                  >
                    {ALL_BOOKING_SERVICES.map((svc) => (
                      <option key={svc} value={svc}>
                        {svc}
                      </option>
                    ))}
                  </select>
                  {errors.service ? (
                    <p className="mt-1 text-xs text-emergency">{errors.service}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-date"
                    className="mb-1.5 block text-xs font-semibold text-pine"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="contact-date"
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full rounded-xl border border-moss bg-cream px-3.5 py-2.5 text-sm text-pine transition focus:border-eucalyptus focus:bg-alabaster focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold text-pine"
                >
                  Brief Message or Symptoms (Optional)
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share preferred morning/evening timing, doctor preference, or any reports you are carrying..."
                  className="w-full rounded-xl border border-moss bg-cream px-3.5 py-2.5 text-sm text-pine placeholder:text-slate-green/60 transition focus:border-eucalyptus focus:bg-alabaster focus:outline-none"
                />
              </div>

              {submittedUrl ? (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-eucalyptus/30 bg-celadon p-3.5 text-xs text-pine">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-eucalyptus" />
                    <span>
                      Your pre-filled WhatsApp booking message is ready.
                    </span>
                  </div>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-eucalyptus underline"
                  >
                    Open WhatsApp again ↗
                  </a>
                </div>
              ) : null}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-eucalyptus px-6 py-3.5 text-sm font-semibold text-cream shadow-[var(--shadow-soft)] transition hover:bg-eucalyptus-hover sm:flex-initial"
                >
                  <Send className="h-4 w-4 text-gold-soft" />
                  Send on WhatsApp
                </button>

                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-eucalyptus/35 bg-cream px-6 py-3.5 text-sm font-semibold text-pine transition hover:border-eucalyptus hover:bg-celadon sm:flex-initial"
                >
                  <Phone className="h-4 w-4 text-eucalyptus" />
                  Call Clinic
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
