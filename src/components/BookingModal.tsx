import { FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  MapPin,
  Phone,
  Send,
  User,
  X,
} from 'lucide-react';
import { CLINIC_INFO, COPY, DENTAL_SERVICES, Language, TIME_SLOTS } from '../data/clinicData';

interface BookingModalProps {
  isOpen: boolean;
  lang: Language;
  initialServiceId: string;
  onClose: () => void;
}

interface ModalReceipt {
  referenceCode: string;
  serviceId: string;
  patientName: string;
  phoneNumber: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
}

function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatReadableDate(isoDate: string, lang: Language): string {
  if (!isoDate) return '';
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return isoDate;
  const dateObj = new Date(year, month - 1, day);
  return dateObj.toLocaleDateString(lang === 'am' ? 'am-ET' : 'en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function getSlotLabel(value: string, lang: Language): string {
  for (const group of TIME_SLOTS) {
    const found = group.slots.find((slot) => slot.value === value);
    if (found) return found.label[lang];
  }
  return value;
}

export function BookingModal({ isOpen, lang, initialServiceId, onClose }: BookingModalProps) {
  const [serviceId, setServiceId] = useState(initialServiceId || DENTAL_SERVICES[0].id);
  const [patientName, setPatientName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [preferredDate, setPreferredDate] = useState(getTodayIsoDate);
  const [preferredTime, setPreferredTime] = useState('Morning · 10:00 AM');
  const [notes, setNotes] = useState('');
  const [errorKey, setErrorKey] = useState<'name' | 'phone' | 'dateTime' | null>(null);
  const [receipt, setReceipt] = useState<ModalReceipt | null>(null);

  const m = COPY.modal;

  useEffect(() => {
    if (isOpen) {
      setServiceId(initialServiceId || DENTAL_SERVICES[0].id);
      setReceipt(null);
      setErrorKey(null);
    }
  }, [isOpen, initialServiceId]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const selectedService = DENTAL_SERVICES.find((item) => item.id === serviceId) || DENTAL_SERVICES[0];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = patientName.trim();
    const digitsOnly = phoneNumber.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setErrorKey('name');
      return;
    }

    if (digitsOnly.length < 9) {
      setErrorKey('phone');
      return;
    }

    if (!preferredDate || !preferredTime) {
      setErrorKey('dateTime');
      return;
    }

    const refSuffix = String(Math.floor(1000 + Math.random() * 9000));
    setErrorKey(null);
    setReceipt({
      referenceCode: `ZDC-${refSuffix}`,
      serviceId,
      patientName: trimmedName,
      phoneNumber: phoneNumber.trim(),
      preferredDate,
      preferredTime,
      notes: notes.trim(),
    });
  };

  const handleBookAnother = () => {
    setReceipt(null);
    setPatientName('');
    setPhoneNumber('');
    setNotes('');
    setErrorKey(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Panel */}
      <div className="relative z-10 w-full max-w-xl max-h-[92vh] overflow-y-auto bg-white rounded-2xl border border-slate-200 shadow-xl">
        {/* Top Modal Header with Selected Service Title */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-slate-200 px-6 py-5 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-teal-700">
              {m.selectedServiceLabel[lang]}
            </p>
            <h2
              id="booking-modal-title"
              className="text-xl sm:text-2xl font-bold text-slate-900 mt-1 leading-snug"
            >
              {selectedService.title[lang]}
            </h2>
            {!receipt && (
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                {m.subtitle[lang]}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={m.closeLabel[lang]}
            className="w-9 h-9 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-50 flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6">
          {receipt ? (
            /* Instant Green Confirmation Receipt */
            <div role="status" aria-live="polite" className="space-y-6">
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-5">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-emerald-800 tabular-nums">
                      {m.receipt.badge[lang]} · {m.receipt.refLabel[lang]} {receipt.referenceCode}
                    </p>
                    <h3 className="text-lg sm:text-xl font-bold text-emerald-950 mt-0.5">
                      {m.receipt.heading[lang]}
                    </h3>
                    <p className="text-sm text-emerald-900/90 mt-1.5 leading-relaxed">
                      {m.receipt.subtext[lang]}{' '}
                      <span className="font-semibold tabular-nums">{receipt.phoneNumber}</span>
                    </p>
                  </div>
                </div>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-5 text-sm">
                <div className="sm:col-span-2">
                  <dt className="text-xs text-slate-500">{m.receipt.serviceRow[lang]}</dt>
                  <dd className="font-semibold text-slate-900 mt-0.5">
                    {(DENTAL_SERVICES.find((s) => s.id === receipt.serviceId) || selectedService).title[lang]}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">{m.receipt.nameRow[lang]}</dt>
                  <dd className="font-semibold text-slate-900 mt-0.5">{receipt.patientName}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">{m.receipt.phoneRow[lang]}</dt>
                  <dd className="font-semibold text-slate-900 mt-0.5 tabular-nums">{receipt.phoneNumber}</dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">{m.receipt.dateRow[lang]}</dt>
                  <dd className="font-semibold text-slate-900 mt-0.5 tabular-nums">
                    {formatReadableDate(receipt.preferredDate, lang)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">{m.receipt.timeRow[lang]}</dt>
                  <dd className="font-semibold text-slate-900 mt-0.5 tabular-nums">
                    {getSlotLabel(receipt.preferredTime, lang)}
                  </dd>
                </div>
                {receipt.notes && (
                  <div className="sm:col-span-2 pt-2 border-t border-slate-200">
                    <dt className="text-xs text-slate-500">{m.receipt.notesRow[lang]}</dt>
                    <dd className="text-slate-800 mt-0.5">{receipt.notes}</dd>
                  </div>
                )}
              </dl>

              <div className="flex items-center gap-2 text-xs text-slate-600">
                <MapPin className="w-4 h-4 text-teal-700 shrink-0" aria-hidden="true" />
                <span>{CLINIC_INFO.location[lang]}</span>
              </div>

              <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-3 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={handleBookAnother}
                  className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {m.receipt.anotherBtn[lang]}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {m.receipt.doneBtn[lang]}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {errorKey && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-sm"
                >
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{m.errors[errorKey][lang]}</span>
                </div>
              )}

              {/* Quick service switcher in case opened from header Book Now */}
              <div>
                <label
                  htmlFor="modal-service-select"
                  className="block text-xs font-medium text-slate-600 mb-1.5"
                >
                  {m.changeServiceLabel[lang]}
                </label>
                <select
                  id="modal-service-select"
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:border-teal-700 focus:bg-white focus:ring-2 focus:ring-teal-700/20 focus:outline-none transition-colors"
                >
                  {DENTAL_SERVICES.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.title[lang]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="modal-patient-name"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    {m.nameLabel[lang]}
                  </label>
                  <div className="relative">
                    <User
                      className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="modal-patient-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder={m.namePlaceholder[lang]}
                      className="w-full pl-10 pr-4 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="modal-phone-number"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    {m.phoneLabel[lang]}
                  </label>
                  <div className="relative">
                    <Phone
                      className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="modal-phone-number"
                      type="tel"
                      required
                      autoComplete="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder={m.phonePlaceholder[lang]}
                      className="w-full pl-10 pr-4 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg tabular-nums focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20 focus:outline-none transition-colors"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="modal-preferred-date"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    {m.dateLabel[lang]}
                  </label>
                  <div className="relative">
                    <Calendar
                      className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="modal-preferred-date"
                      type="date"
                      required
                      min={getTodayIsoDate()}
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full pl-10 pr-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg tabular-nums focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="modal-preferred-time"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    {m.timeLabel[lang]}
                  </label>
                  <div className="relative">
                    <Clock
                      className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <select
                      id="modal-preferred-time"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full pl-10 pr-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg tabular-nums focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20 focus:outline-none transition-colors"
                    >
                      {TIME_SLOTS.map((group) => (
                        <optgroup key={group.periodKey} label={group.group[lang]}>
                          {group.slots.map((slot) => (
                            <option key={slot.value} value={slot.value}>
                              {slot.label[lang]}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="modal-notes"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  {m.notesLabel[lang]}
                </label>
                <div className="relative">
                  <FileText
                    className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 pointer-events-none"
                    aria-hidden="true"
                  />
                  <textarea
                    id="modal-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={m.notesPlaceholder[lang]}
                    className="w-full pl-10 pr-4 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20 focus:outline-none transition-colors resize-none"
                  />
                </div>
              </div>

              {/* Dual Booking Options Inside Modal */}
              <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                >
                  {m.primaryBtn[lang]}
                </button>

                <a
                  href={CLINIC_INFO.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200/80 border border-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-800"
                >
                  <Send className="w-4 h-4 text-teal-700" aria-hidden="true" />
                  <span>{m.secondaryBtn[lang]}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
