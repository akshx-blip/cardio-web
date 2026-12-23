import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Phone, Send, X } from 'lucide-react';
import { ALL_BOOKING_SERVICES, CLINIC_INFO } from '../data/cardiologyData';
import { useModalA11y } from '../hooks/useModalA11y';

interface BookingModalProps {
  isOpen: boolean;
  initialService?: string;
  initialDoctor?: string;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  initialService,
  initialDoctor,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(
    initialService || ALL_BOOKING_SERVICES[0]
  );
  const [date, setDate] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setService(initialService || ALL_BOOKING_SERVICES[0]);
      setNote(initialDoctor ? `Preferred specialist: ${initialDoctor}` : '');
      setError('');
      setWhatsappUrl(null);
    }
  }, [isOpen, initialService, initialDoctor]);

  useModalA11y({ isOpen, onClose });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter the patient name.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit phone or WhatsApp number.');
      return;
    }
    setError('');
    const lines = [
      'Hello Aarogya Heart & Vascular Centre,',
      'I would like to book an appointment:',
      `• Name: ${name.trim()}`,
      `• Phone: ${phone.trim()}`,
      `• Service: ${service}`,
      date ? `• Preferred Date: ${date}` : null,
      note.trim() ? `• Note: ${note.trim()}` : null,
    ].filter(Boolean);

    const url = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
    setWhatsappUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          key="booking-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Book a Cardiology Consultation"
          className="fixed inset-0 z-[85] flex items-end justify-center bg-forest-deep/75 p-0 backdrop-blur-xs sm:items-center sm:p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-[1.75rem] border border-moss bg-alabaster p-6 shadow-[var(--shadow-elevated)] sm:rounded-[1.75rem] sm:p-7"
          >
            <div className="flex items-start justify-between gap-3 border-b border-moss/70 pb-4">
              <div>
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-gold-deep">
                  Instant Slot Request
                </span>
                <h3 className="mt-1 font-display text-3xl font-semibold leading-tight text-pine">
                  Book Consultation
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close booking modal"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-moss bg-cream text-pine hover:border-eucalyptus hover:bg-celadon"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="modal-name"
                  className="mb-1 block text-xs font-semibold text-pine"
                >
                  Patient Name *
                </label>
                <input
                  id="modal-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter full name"
                  className="w-full rounded-xl border border-moss bg-cream px-3.5 py-2.5 text-sm text-pine placeholder:text-slate-green/60 focus:border-eucalyptus focus:bg-alabaster focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="modal-phone"
                  className="mb-1 block text-xs font-semibold text-pine"
                >
                  Phone / WhatsApp Number *
                </label>
                <input
                  id="modal-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full rounded-xl border border-moss bg-cream px-3.5 py-2.5 text-sm text-pine placeholder:text-slate-green/60 focus:border-eucalyptus focus:bg-alabaster focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="modal-service"
                  className="mb-1 block text-xs font-semibold text-pine"
                >
                  Service / Procedure
                </label>
                <select
                  id="modal-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full rounded-xl border border-moss bg-cream px-3.5 py-2.5 text-sm text-pine focus:border-eucalyptus focus:bg-alabaster focus:outline-none"
                >
                  {ALL_BOOKING_SERVICES.map((svc) => (
                    <option key={svc} value={svc}>
                      {svc}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="modal-date"
                  className="mb-1 block text-xs font-semibold text-pine"
                >
                  Preferred Date
                </label>
                <input
                  id="modal-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl border border-moss bg-cream px-3.5 py-2.5 text-sm text-pine focus:border-eucalyptus focus:bg-alabaster focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="modal-note"
                  className="mb-1 block text-xs font-semibold text-pine"
                >
                  Additional Notes
                </label>
                <textarea
                  id="modal-note"
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Optional doctor preference or questions..."
                  className="w-full rounded-xl border border-moss bg-cream px-3.5 py-2.5 text-sm text-pine placeholder:text-slate-green/60 focus:border-eucalyptus focus:bg-alabaster focus:outline-none"
                />
              </div>

              {error ? <p className="text-xs font-medium text-emergency">{error}</p> : null}

              {whatsappUrl ? (
                <div className="flex items-center gap-2 rounded-xl border border-eucalyptus/30 bg-celadon p-3 text-xs text-pine">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-eucalyptus" />
                  <span>
                    WhatsApp opened!{' '}
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-eucalyptus underline"
                    >
                      Tap here if not redirected
                    </a>
                    .
                  </span>
                </div>
              ) : null}

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-eucalyptus px-5 py-3 text-sm font-semibold text-cream transition hover:bg-eucalyptus-hover"
                >
                  <Send className="h-4 w-4 text-gold-soft" />
                  Confirm via WhatsApp
                </button>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-moss bg-cream px-4 py-3 text-sm font-semibold text-pine hover:border-eucalyptus hover:bg-celadon"
                >
                  <Phone className="h-4 w-4 text-eucalyptus" />
                  Call
                </a>
              </div>
            </form>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
