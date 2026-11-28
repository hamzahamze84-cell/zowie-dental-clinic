import { useState } from 'react';
import {
  ArrowRight,
  Baby,
  Check,
  Clock,
  ExternalLink,
  HeartPulse,
  Layers,
  MapPin,
  Menu,
  Phone,
  ScanLine,
  Send,
  ShieldCheck,
  Smile,
  X,
} from 'lucide-react';
import { BookingModal } from './components/BookingModal';
import { BookingSection } from './components/BookingSection';
import { ClinicImage } from './components/ClinicImage';
import { CLINIC_INFO, COPY, DENTAL_SERVICES, DentalService, Language } from './data/clinicData';

function renderServiceIcon(iconKey: DentalService['iconKey']) {
  switch (iconKey) {
    case 'orthodontics':
      return <ScanLine className="w-5 h-5" aria-hidden="true" />;
    case 'scaling':
      return <Smile className="w-5 h-5" aria-hidden="true" />;
    case 'root-canal':
      return <HeartPulse className="w-5 h-5" aria-hidden="true" />;
    case 'implants':
      return <Layers className="w-5 h-5" aria-hidden="true" />;
    case 'pediatric':
      return <Baby className="w-5 h-5" aria-hidden="true" />;
    case 'emergency':
      return <Clock className="w-5 h-5" aria-hidden="true" />;
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [selectedServiceId, setSelectedServiceId] = useState<string>(DENTAL_SERVICES[0].id);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const openModalForService = (serviceId: string) => {
    setMobileMenuOpen(false);
    setSelectedServiceId(serviceId);
    setIsModalOpen(true);
  };

  return (
    <div lang={lang} className="min-h-screen flex flex-col bg-white text-slate-900">
      {/* Refined Top Concept Demo Badge Bar */}
      <div className="bg-slate-50 border-b border-slate-200/80 text-slate-600 text-center px-4 py-1.5 text-xs font-medium tracking-wide">
        {CLINIC_INFO.demoBadge}
      </div>

      {/* Top Navigation Menu: Logo & Name | Center Menu Links | EN/AM Toggle + Book Now */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          {/* Left: Clinic Logo & Name */}
          <a
            href="#home"
            className="inline-flex items-center gap-2.5 text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700"
          >
            <span
              aria-hidden="true"
              className="w-8 h-8 rounded-lg bg-teal-700 text-white flex items-center justify-center shrink-0"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
            <span>{CLINIC_INFO.brandName[lang]}</span>
          </a>

          {/* Center Menu Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <a
              href="#home"
              className="hover:text-teal-700 transition-colors whitespace-nowrap shrink-0"
            >
              {COPY.nav.home[lang]}
            </a>
            <a
              href="#services"
              className="hover:text-teal-700 transition-colors whitespace-nowrap shrink-0"
            >
              {COPY.nav.services[lang]}
            </a>
            <a
              href="#why-choose-us"
              className="hover:text-teal-700 transition-colors whitespace-nowrap shrink-0"
            >
              {COPY.nav.whyChooseUs[lang]}
            </a>
            <a
              href="#location"
              className="hover:text-teal-700 transition-colors whitespace-nowrap shrink-0"
            >
              {COPY.nav.location[lang]}
            </a>
          </nav>

          {/* Right: EN | አማ Language Toggle + Primary Book Now Button */}
          <div className="flex items-center gap-3 shrink-0">
            <div
              role="group"
              aria-label="Language switch"
              className="inline-flex items-center p-0.5 rounded-full bg-slate-100 border border-slate-200 shrink-0"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-3 py-1 text-xs font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                  lang === 'en'
                    ? 'bg-teal-700 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('am')}
                aria-pressed={lang === 'am'}
                className={`px-3 py-1 text-xs font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                  lang === 'am'
                    ? 'bg-teal-700 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                አማ
              </button>
            </div>

            <button
              type="button"
              onClick={() => openModalForService(selectedServiceId)}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
              {COPY.nav.bookNow[lang]}
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Hamburger Menu */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2"
          >
            <a
              href="#home"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 text-sm font-medium text-slate-700 hover:text-teal-700"
            >
              {COPY.nav.home[lang]}
            </a>
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 text-sm font-medium text-slate-700 hover:text-teal-700"
            >
              {COPY.nav.services[lang]}
            </a>
            <a
              href="#why-choose-us"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 text-sm font-medium text-slate-700 hover:text-teal-700"
            >
              {COPY.nav.whyChooseUs[lang]}
            </a>
            <a
              href="#location"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 text-sm font-medium text-slate-700 hover:text-teal-700"
            >
              {COPY.nav.location[lang]}
            </a>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => openModalForService(selectedServiceId)}
                className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors cursor-pointer"
              >
                {COPY.nav.bookNow[lang]}
              </button>
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">
        {/* 1. Hero Section */}
        <section id="home" className="pt-12 pb-16 lg:pt-20 lg:pb-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-center">
                {/* Working Hours Indicator */}
                <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-lg bg-teal-50 border border-teal-200/80 text-teal-800 text-xs sm:text-sm font-medium mb-6 tabular-nums">
                  <Clock className="w-4 h-4 text-teal-700 shrink-0" aria-hidden="true" />
                  <span>{COPY.hero.hoursBadge[lang]}</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-tight text-slate-900 leading-[1.18] [text-wrap:balance]">
                  {COPY.hero.headline[lang]}
                </h1>

                <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                  {COPY.hero.subheadline[lang]}
                </p>

                {/* Two Clean CTA Buttons */}
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => openModalForService(selectedServiceId)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                  >
                    <span>{COPY.hero.primaryCta[lang]}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <a
                    href={CLINIC_INFO.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 hover:border-slate-400 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                  >
                    <Send className="w-4 h-4 text-teal-700" aria-hidden="true" />
                    <span>{COPY.hero.secondaryCta[lang]}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="h-full min-h-[300px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-50">
                  <ClinicImage
                    src="/src/assets/images/hero_zowie_dental_1795848388962.jpg"
                    alt={COPY.hero.imageAlt[lang]}
                    title={COPY.hero.imageTitle[lang]}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Full-width 4-column clinic highlights strip */}
            <div className="mt-14 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {COPY.hero.highlights.map((item, idx) => (
                <div key={idx}>
                  <p className="text-xs font-medium text-slate-500">{item.label[lang]}</p>
                  {idx === 2 ? (
                    <a
                      href={CLINIC_INFO.phoneHref}
                      className="inline-block text-sm font-semibold text-teal-700 hover:text-teal-800 mt-1 tabular-nums"
                    >
                      {item.value[lang]}
                    </a>
                  ) : (
                    <p className="text-sm font-semibold text-slate-900 mt-1 tabular-nums">
                      {item.value[lang]}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Interactive 6-Card Dental Services Grid with Direct Pop-up Modal */}
        <section id="services" className="py-20 lg:py-24 bg-slate-50/50 border-t border-slate-200/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-teal-700 mb-2">
                  {COPY.services.kicker[lang]}
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
                  {COPY.services.heading[lang]}
                </h2>
              </div>
              <p className="text-sm text-slate-600 max-w-sm leading-relaxed">
                {COPY.services.helper[lang]}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {DENTAL_SERVICES.map((service) => (
                <article
                  key={service.id}
                  className="rounded-2xl border border-slate-200 hover:border-teal-600/60 bg-white p-6 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div className="w-11 h-11 rounded-xl bg-teal-50 border border-teal-100 text-teal-700 flex items-center justify-center shrink-0">
                        {renderServiceIcon(service.iconKey)}
                      </div>
                      <span className="text-xs font-medium text-slate-400 tabular-nums">
                        {service.index}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 leading-snug">
                      {service.title[lang]}
                    </h3>

                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {service.description[lang]}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-slate-100 space-y-4">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span>{service.duration[lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{service.careNote[lang]}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => openModalForService(service.id)}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-teal-800 bg-teal-50 hover:bg-teal-700 hover:text-white border border-teal-200/80 hover:border-teal-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                    >
                      <span>{COPY.services.bookAction[lang]}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Why Choose Us Section */}
        <section id="why-choose-us" className="py-20 lg:py-24 bg-white border-t border-slate-200/80">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              <div className="lg:col-span-5">
                <div className="h-full min-h-[280px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-50">
                  <ClinicImage
                    src="/src/assets/images/clinic_care_consultation_1795848389023.jpg"
                    alt={COPY.patientCare.imageAlt[lang]}
                    title={COPY.patientCare.imageTitle[lang]}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-sm font-semibold text-teal-700 mb-2">
                  <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{COPY.patientCare.kicker[lang]}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
                  {COPY.patientCare.heading[lang]}
                </h2>

                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  {COPY.patientCare.description[lang]}
                </p>

                <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-700">
                  {COPY.patientCare.points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-teal-700 mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{point[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* On-Page Dual Appointment Booking Section */}
        <BookingSection
          lang={lang}
          selectedServiceId={selectedServiceId}
          onServiceChange={setSelectedServiceId}
        />
      </main>

      {/* 4. Clean Clinic Footer */}
      <footer id="location" className="bg-white text-slate-600 border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-200">
            <div className="md:col-span-5">
              <p className="text-lg font-bold text-slate-900">
                {CLINIC_INFO.brandName[lang]}
              </p>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed max-w-md">
                {COPY.footer.tagline[lang]}
              </p>
            </div>

            <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8 text-sm">
              <div>
                <div className="flex items-center gap-2 font-semibold text-slate-900 mb-2">
                  <MapPin className="w-4 h-4 text-teal-700 shrink-0" aria-hidden="true" />
                  <span>{COPY.footer.locationLabel[lang]}</span>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  {CLINIC_INFO.location[lang]}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 font-semibold text-slate-900 mb-2">
                  <Phone className="w-4 h-4 text-teal-700 shrink-0" aria-hidden="true" />
                  <span>{COPY.footer.phoneLabel[lang]}</span>
                </div>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="text-teal-700 hover:text-teal-800 transition-colors font-semibold tabular-nums"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
                <p className="text-xs text-slate-500 mt-1">
                  {COPY.footer.phoneSub[lang]}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 font-semibold text-slate-900 mb-2">
                  <Clock className="w-4 h-4 text-teal-700 shrink-0" aria-hidden="true" />
                  <span>{COPY.footer.hoursLabel[lang]}</span>
                </div>
                <p className="text-slate-600 tabular-nums leading-relaxed">
                  {CLINIC_INFO.hours[lang]}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  {COPY.footer.hoursSub[lang]}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500">
            <p>
              &copy; {new Date().getFullYear()} {CLINIC_INFO.brandName[lang]}. {COPY.footer.rights[lang]}
            </p>
            <p>{CLINIC_INFO.demoBadge}</p>
          </div>
        </div>
      </footer>

      {/* Direct Pop-up Booking Modal */}
      <BookingModal
        isOpen={isModalOpen}
        lang={lang}
        initialServiceId={selectedServiceId}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
