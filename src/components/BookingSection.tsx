import { FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { CLINIC_INFO, COPY, DENTAL_SERVICES, Language, TIME_SLOTS } from '../data/clinicData';

interface BookingSectionProps {
  lang: Language;
  selectedServiceId: string;
  onServiceChange: (serviceId: string) => void;
}

interface BookingConfirmation {
  referenceCode: string;
  patientName: string;
  phoneNumber: string;
  serviceId: string;
  preferredDate: string;
  preferredTime: string;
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

export function BookingSection({ lang, selectedServiceId, onServiceChange }: BookingSectionProps) {
  const [patientName, setPatientName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [serviceId, setServiceId] = useState(selectedServiceId || DENTAL_SERVICES[0].id);
  const [preferredDate, setPreferredDate] = useState(getTodayIsoDate);
  const [preferredTime, setPreferredTime] = useState('Morning · 10:00 AM');
  const [errorKey, setErrorKey] = useState<'name' | 'phone' | 'dateTime' | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);

  const t = COPY.booking;

  useEffect(() => {
    if (selectedServiceId) {
      setServiceId(selectedServiceId);
      setConfirmation(null);
    }
  }, [selectedServiceId]);

  const getServiceLabel = (id: string) => {
    const matched = DENTAL_SERVICES.find((item) => item.id === id);
    return matched ? matched.title[lang] : t.generalOption[lang];
  };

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
    setConfirmation({
      referenceCode: `ZDC-${refSuffix}`,
      patientName: trimmedName,
      phoneNumber: phoneNumber.trim(),
      serviceId,
      preferredDate,
      preferredTime,
    });
  };

  const handleReset = () => {
    setConfirmation(null);
    setPatientName('');
    setPhoneNumber('');
    setErrorKey(null);
  };

  return (
    <section id="booking" className="py-20 lg:py-24 bg-slate-50/70 border-t border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-teal-700 mb-2">
            {t.kicker[lang]}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
            {t.heading[lang]}
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            {t.subheading[lang]}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Side: Website Appointment Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
            {confirmation ? (
              <div role="status" aria-live="polite" className="py-2">
                <div className="flex items-start gap-4 pb-6 border-b border-slate-200">
                  <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-100 text-teal-700 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-teal-700 tabular-nums">
                      {t.confirmation.badge[lang]} · {t.confirmation.refLabel[lang]} {confirmation.referenceCode}
                    </p>
                    <h3 className="text-2xl font-bold text-slate-900 mt-1">
                      {t.confirmation.heading[lang]}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {t.confirmation.messagePrefix[lang]} {confirmation.patientName}. {t.confirmation.messageSuffix[lang]}{' '}
                      <span className="font-semibold text-slate-900 tabular-nums">
                        {confirmation.phoneNumber}
                      </span>
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-6 border-b border-slate-200 text-sm">
                  <div>
                    <dt className="text-slate-500">{t.nameLabel[lang]}</dt>
                    <dd className="font-semibold text-slate-900 mt-0.5">{confirmation.patientName}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">{t.phoneLabel[lang]}</dt>
                    <dd className="font-semibold text-slate-900 mt-0.5 tabular-nums">{confirmation.phoneNumber}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-slate-500">{t.serviceLabel[lang]}</dt>
                    <dd className="font-semibold text-slate-900 mt-0.5">
                      {getServiceLabel(confirmation.serviceId)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">{t.dateLabel[lang]}</dt>
                    <dd className="font-semibold text-slate-900 mt-0.5 tabular-nums">
                      {formatReadableDate(confirmation.preferredDate, lang)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">{t.timeLabel[lang]}</dt>
                    <dd className="font-semibold text-slate-900 mt-0.5 tabular-nums">
                      {getSlotLabel(confirmation.preferredTime, lang)}
                    </dd>
                  </div>
                </dl>

                <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <MapPin className="w-4 h-4 text-teal-700 shrink-0" aria-hidden="true" />
                    <span>{CLINIC_INFO.location[lang]}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-teal-800 bg-teal-50 hover:bg-teal-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                  >
                    {t.confirmation.bookAnother[lang]}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="pb-4 border-b border-slate-100">
                  <h3 className="text-xl font-bold text-slate-900">
                    {t.formTitle[lang]}
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    {t.formSubtitle[lang]}
                  </p>
                </div>

                {errorKey && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-sm"
                  >
                    <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{t.errors[errorKey][lang]}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="patient-name"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      {t.nameLabel[lang]}
                    </label>
                    <div className="relative">
                      <User
                        className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="patient-name"
                        name="patientName"
                        type="text"
                        required
                        autoComplete="name"
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        placeholder={t.namePlaceholder[lang]}
                        className="w-full pl-10 pr-4 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="phone-number"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      {t.phoneLabel[lang]}
                    </label>
                    <div className="relative">
                      <Phone
                        className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="phone-number"
                        name="phoneNumber"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        placeholder={t.phonePlaceholder[lang]}
                        className="w-full pl-10 pr-4 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg tabular-nums focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="dental-service"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    {t.serviceLabel[lang]}
                  </label>
                  <select
                    id="dental-service"
                    name="dentalService"
                    value={serviceId}
                    onChange={(e) => {
                      setServiceId(e.target.value);
                      onServiceChange(e.target.value);
                    }}
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20 focus:outline-none transition-colors"
                  >
                    {DENTAL_SERVICES.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.title[lang]}
                      </option>
                    ))}
                    <option value="general-consultation">
                      {t.generalOption[lang]}
                    </option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="preferred-date"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      {t.dateLabel[lang]}
                    </label>
                    <div className="relative">
                      <Calendar
                        className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="preferred-date"
                        name="preferredDate"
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
                      htmlFor="preferred-time"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      {t.timeLabel[lang]}
                    </label>
                    <div className="relative">
                      <Clock
                        className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <select
                        id="preferred-time"
                        name="preferredTime"
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="w-full pl-10 pr-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg tabular-nums focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20 focus:outline-none transition-colors"
                      >
                        {TIME_SLOTS.map((group) => (
                          <optgroup key={group.group.en} label={group.group[lang]}>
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

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                  >
                    {t.submitBtn[lang]}
                  </button>
                  <p className="text-xs text-slate-500">
                    {t.walkInNote[lang]}
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Right Side: Telegram Bot Booking Card */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 flex flex-col justify-between shadow-xs">
            <div>
              <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-100 text-teal-700 flex items-center justify-center mb-5">
                <Send className="w-5 h-5" aria-hidden="true" />
              </div>

              <h3 className="text-2xl font-bold text-slate-900 [text-wrap:balance]">
                {t.telegramCard.heading[lang]}
              </h3>

              <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                {t.telegramCard.description[lang]}
              </p>

              <ol className="mt-6 space-y-3 border-t border-slate-100 pt-6 text-sm text-slate-700">
                {t.telegramCard.steps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="font-semibold text-teal-700 tabular-nums shrink-0">
                      0{idx + 1}.
                    </span>
                    <span>{step[lang]}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 space-y-4">
              <a
                href={CLINIC_INFO.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{t.telegramCard.button[lang]}</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
              </a>

              <div className="flex items-center justify-between text-xs text-slate-600 gap-2">
                <span>{t.telegramCard.urgentPrompt[lang]}</span>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="font-semibold text-teal-700 hover:text-teal-800 transition-colors tabular-nums whitespace-nowrap"
                >
                  {t.telegramCard.callPrefix[lang]} {CLINIC_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
