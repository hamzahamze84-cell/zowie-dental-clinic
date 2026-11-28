export type Language = 'en' | 'am';

export interface DentalService {
  id: string;
  index: string;
  iconKey:
    | 'orthodontics'
    | 'scaling'
    | 'root-canal'
    | 'implants'
    | 'pediatric'
    | 'emergency';
  title: Record<Language, string>;
  description: Record<Language, string>;
  duration: Record<Language, string>;
  careNote: Record<Language, string>;
}

export const CLINIC_INFO = {
  brandName: {
    en: 'Zowie Dental Clinic',
    am: 'ዞዊ የጥርስ ክሊኒክ',
  },
  demoBadge: 'Concept Demo by Halal Digital Marketing',
  phoneDisplay: '091 391 4088',
  phoneHref: 'tel:+251913914088',
  telegramUrl: 'https://t.me',
  location: {
    en: 'Addisu Gebeya / Gulele Area (3P5P+MMP), Addis Ababa',
    am: 'አዲሱ ገበያ / ጉለሌ አካባቢ (3P5P+MMP)፣ አዲስ አበባ',
  },
  hours: {
    en: 'Monday – Sunday: 8:10 AM – 6:00 AM',
    am: 'ከሰኞ – እሁድ፡ ከጠዋቱ 2:10 – ሌሊቱ 12:00',
  },
};

export const DENTAL_SERVICES: DentalService[] = [
  {
    id: 'orthodontics-braces',
    index: '01',
    iconKey: 'orthodontics',
    title: {
      en: 'Orthodontics & Braces',
      am: 'የጥርስ ማስተካከያ / ብሬስ',
    },
    description: {
      en: 'Custom metal, ceramic, and clear alignment plans for teens and adults, with digital bite evaluation and monthly follow-ups.',
      am: 'ለታዳጊዎችና ለአዋቂዎች የተዘጋጀ የብረት፣ የሴራሚክ እና ግልጽ የጥርስ ማስተካከያ አገልግሎት ከተከታታይ ወርሃዊ ክትትል ጋር።',
    },
    duration: {
      en: 'Consultation + monthly care',
      am: 'ምክር + ወርሃዊ ክትትል',
    },
    careNote: {
      en: 'Digital alignment check',
      am: 'ዲጂታል ምርመራ',
    },
  },
  {
    id: 'scaling-whitening',
    index: '02',
    iconKey: 'scaling',
    title: {
      en: 'Dental Scaling & Whitening',
      am: 'የጥርስ ንጽህና እና ማንጻት',
    },
    description: {
      en: 'Gentle ultrasonic tartar removal, stain polishing, and enamel-safe whitening to keep gums healthy and brighten your smile.',
      am: 'ያለ ህመም የጥርስ ድንጋይ ማስወገድ፣ እድፍ ማጽዳት እና የጥርስዎን ተፈጥሯዊ ንጽህና እና ውበት የሚመልስ የጥርስ ማንጻት አገልግሎት።',
    },
    duration: {
      en: '30–45 min visit',
      am: '30–45 ደቂቃ',
    },
    careNote: {
      en: 'Ultrasonic gentle care',
      am: 'ያለ ህመም ንጽህና',
    },
  },
  {
    id: 'filling-root-canal',
    index: '03',
    iconKey: 'root-canal',
    title: {
      en: 'Tooth Filling & Root Canal',
      am: 'ጥርስ መሙላት እና የስር ህክምና',
    },
    description: {
      en: 'Tooth-colored composite fillings and calm, pain-free root canal therapy designed to preserve natural teeth and stop pain.',
      am: 'ከተፈጥሮ ጥርስ ጋር የሚመሳሰል የጥርስ መሙላት እና ተፈጥሯዊ ጥርስዎን ለማዳን የሚረዳ የህመም አልባ የስር ህክምና።',
    },
    duration: {
      en: '45–75 min visit',
      am: '45–75 ደቂቃ',
    },
    careNote: {
      en: 'Modern local anesthesia',
      am: 'ዘመናዊ ማደንዘዣ',
    },
  },
  {
    id: 'implants-crowns',
    index: '04',
    iconKey: 'implants',
    title: {
      en: 'Dental Implants & Crowns',
      am: 'ጥርስ መትከል',
    },
    description: {
      en: 'Durable, natural-looking dental implants, zirconia crowns, and fixed bridges engineered for comfortable chewing and lasting strength.',
      am: 'ለማኘክ ምቹ እና ለረጅም ጊዜ የሚቆዩ ተፈጥሯዊ መልክ ያላቸው የጥርስ መትከል፣ ዘውድ እና ድልድይ አገልግሎቶች።',
    },
    duration: {
      en: 'Custom restoration plan',
      am: 'በልዩ ዕቅድ የሚሰራ',
    },
    careNote: {
      en: 'Biocompatible materials',
      am: 'ዘላቂ የህክምና ጥራት',
    },
  },
  {
    id: 'pediatric-care',
    index: '05',
    iconKey: 'pediatric',
    title: {
      en: 'Pediatric Dental Care',
      am: 'የህጻናት የጥርስ ህክምና',
    },
    description: {
      en: 'Warm, fear-free checkups, gentle cavity prevention, fluoride protection, and sealants tailored specifically for children.',
      am: 'ለህጻናት በፍቅርና ያለ ፍርሃት የሚሰጥ የጥርስ ምርመራ፣ የመቦርቦር መከላከያ እና የህጻናት ጥርስ እንክብካቤ።',
    },
    duration: {
      en: '25–40 min visit',
      am: '25–40 ደቂቃ',
    },
    careNote: {
      en: 'Child-friendly clinicians',
      am: 'ለህጻናት ተስማሚ',
    },
  },
  {
    id: 'late-night-emergency',
    index: '06',
    iconKey: 'emergency',
    title: {
      en: '24/7 Late-Night Emergency Care',
      am: 'የሌሊት ድንገተኛ የጥርስ ህክምና',
    },
    description: {
      en: 'Immediate relief for sudden toothaches, facial swelling, or dental trauma — covered by our extended hours until 6:00 AM daily.',
      am: 'ለድንገተኛ የጥርስ ህመም፣ እብጠት ወይም አደጋ ፈጣን እፎይታ — በየቀኑ እስከ ሌሊቱ 12:00 ሰዓት ድረስ ክፍት ነን።',
    },
    duration: {
      en: 'Priority urgent triage',
      am: 'ቅድሚያ የሚሰጠው ህክምና',
    },
    careNote: {
      en: 'Open until 6:00 AM',
      am: 'እስከ ሌሊቱ 12:00 ክፍት',
    },
  },
];

export const TIME_SLOTS: Array<{
  periodKey: 'morning' | 'afternoon' | 'late-night';
  group: Record<Language, string>;
  slots: Array<{ value: string; label: Record<Language, string> }>;
}> = [
  {
    periodKey: 'morning',
    group: {
      en: 'Morning (8:10 AM – 12:00 PM)',
      am: 'ጠዋት (2:10 – 6:00)',
    },
    slots: [
      { value: 'Morning · 08:30 AM', label: { en: 'Morning · 08:30 AM', am: 'ጠዋት · 2:30 (08:30 AM)' } },
      { value: 'Morning · 10:00 AM', label: { en: 'Morning · 10:00 AM', am: 'ጠዋት · 4:00 (10:00 AM)' } },
      { value: 'Morning · 11:30 AM', label: { en: 'Morning · 11:30 AM', am: 'ጠዋት · 5:30 (11:30 AM)' } },
    ],
  },
  {
    periodKey: 'afternoon',
    group: {
      en: 'Afternoon & Evening (12:00 PM – 9:00 PM)',
      am: 'ከሰዓት እና ምሽት (6:00 – 3:00)',
    },
    slots: [
      { value: 'Afternoon · 02:00 PM', label: { en: 'Afternoon · 02:00 PM', am: 'ከሰዓት · 8:00 (02:00 PM)' } },
      { value: 'Afternoon · 04:00 PM', label: { en: 'Afternoon · 04:00 PM', am: 'ከሰዓት · 10:00 (04:00 PM)' } },
      { value: 'Afternoon · 06:30 PM', label: { en: 'Evening · 06:30 PM', am: 'ምሽት · 12:30 (06:30 PM)' } },
      { value: 'Afternoon · 08:30 PM', label: { en: 'Evening · 08:30 PM', am: 'ምሽት · 2:30 (08:30 PM)' } },
    ],
  },
  {
    periodKey: 'late-night',
    group: {
      en: 'Late Night Emergency (9:00 PM – 6:00 AM)',
      am: 'የሌሊት ድንገተኛ (3:00 – 12:00)',
    },
    slots: [
      { value: 'Late Night · 10:30 PM', label: { en: 'Late Night · 10:30 PM', am: 'ሌሊት · 4:30 (10:30 PM)' } },
      { value: 'Late Night · 12:30 AM', label: { en: 'Late Night · 12:30 AM', am: 'ሌሊት · 6:30 (12:30 AM)' } },
      { value: 'Late Night · 02:30 AM', label: { en: 'Late Night · 02:30 AM', am: 'ሌሊት · 8:30 (02:30 AM)' } },
      { value: 'Late Night · 04:30 AM', label: { en: 'Late Night · 04:30 AM', am: 'ሌሊት · 10:30 (04:30 AM)' } },
    ],
  },
];

export const COPY = {
  nav: {
    home: { en: 'Home', am: 'መነሻ' },
    services: { en: 'Services', am: 'አገልግሎቶች' },
    whyChooseUs: { en: 'Why Choose Us', am: 'ለምን እኛን ይመርጣሉ' },
    location: { en: 'Location & Hours', am: 'አድራሻ' },
    bookNow: { en: 'Book Now', am: 'ቀጠሮ ይያዙ' },
  },
  hero: {
    hoursBadge: {
      en: 'Open Daily: 8:10 AM – 6:00 AM (ከጠዋቱ 2:10 – ሌሊቱ 12:00)',
      am: 'በየቀኑ ክፍት ነን፡ ከጠዋቱ 2:10 – ሌሊቱ 12:00 (8:10 AM – 6:00 AM)',
    },
    headline: {
      en: 'Trusted, Painless Dental Care in Addisu Gebeya — Zowie Dental Clinic',
      am: 'የጥርስዎ ጤና እና ፈገግታ ቅድሚያችን ነው — ዞዊ የጥርስ ክሊኒክ',
    },
    subheadline: {
      en: 'Modern, gentle dental treatments for families and individuals in Addisu Gebeya, Gulele, Addis Ababa. Open daily including late-night emergency dental care.',
      am: 'በአዲስ አበባ፣ አዲሱ ገበያ / ጉለሌ አካባቢ ዘመናዊና ያለ ህመም የሚሰጥ የጥርስ ህክምና። የሌሊት ድንገተኛ ህክምናን ጨምሮ በየቀኑ አገልግሎት እንሰጣለን።',
    },
    primaryCta: {
      en: 'Book on Website',
      am: 'በድረ-ገጽ ቀጠሮ ይያዙ',
    },
    secondaryCta: {
      en: 'Book via Telegram Bot',
      am: 'በቴሌግራም ቦት ይያዙ',
    },
    imageAlt: {
      en: 'Modern bright treatment suite at Zowie Dental Clinic in Addisu Gebeya, Addis Ababa',
      am: 'በአዲሱ ገበያ የሚገኘው የዞዊ የጥርስ ክሊኒክ ዘመናዊ የህክምና ክፍል',
    },
    imageTitle: {
      en: 'Modern Dental Treatment Suite',
      am: 'ዘመናዊ የጥርስ ህክምና ክፍል',
    },
    highlights: [
      {
        label: { en: 'Daily Hours', am: 'የስራ ሰዓት' },
        value: { en: '8:10 AM – 6:00 AM (Mon–Sun)', am: 'ከጠዋቱ 2:10 – ሌሊቱ 12:00 (ሰኞ–እሁድ)' },
      },
      {
        label: { en: 'Location', am: 'አድራሻ' },
        value: { en: 'Addisu Gebeya / Gulele (3P5P+MMP)', am: 'አዲሱ ገበያ / ጉለሌ (3P5P+MMP)' },
      },
      {
        label: { en: 'Direct Clinic Phone', am: 'ቀጥታ ስልክ' },
        value: { en: '091 391 4088', am: '091 391 4088' },
      },
      {
        label: { en: 'Emergency Coverage', am: 'ድንገተኛ አገልግሎት' },
        value: { en: 'Late-Night Walk-ins Welcome', am: 'የሌሊት ድንገተኛ ታካሚዎችን እንቀበላለን' },
      },
    ],
  },
  services: {
    kicker: { en: 'Clinical Services', am: 'የህክምና አገልግሎቶች' },
    heading: {
      en: '6 Specialized Dental Treatments Under One Roof',
      am: 'ስድስት ልዩ የጥርስ ህክምና አገልግሎቶች በአንድ ጣሪያ ስር',
    },
    helper: {
      en: 'Click "Book This Service" on any card to open an instant booking popup with that treatment pre-selected.',
      am: 'በማንኛውም አገልግሎት ላይ «ቀጠሮ ይያዙ» የሚለውን ሲጫኑ ቀጥታ የምዝገባ መስኮት ይከፈታል።',
    },
    bookAction: {
      en: 'Book This Service',
      am: 'ቀጠሮ ይያዙ',
    },
  },
  patientCare: {
    kicker: { en: 'Why Choose Us · Gulele & Addisu Gebeya', am: 'ለምን እኛን ይመርጣሉ · ጉለሌ እና አዲሱ ገበያ' },
    heading: {
      en: 'Gentle, Transparent Treatment Built Around Your Comfort',
      am: 'ለእርስዎ ምቾት የተዘጋጀ ለስላሳ እና ግልጽ የጥርስ ህክምና',
    },
    description: {
      en: 'Whether you are visiting for routine scaling, bringing a child for their first checkup, or arriving past midnight with urgent tooth pain, our clinicians explain every step clearly before treatment begins.',
      am: 'ለመደበኛ የጥርስ ጽዳት፣ ለህጻናት ምርመራ ወይም ከእኩለ ሌሊት በኋላ ለድንገተኛ የጥርስ ህመም ቢመጡም ሐኪሞቻችን ህክምና ከመጀመሩ በፊት እያንዳንዱን ደረጃ በግልጽ ያስረዱዎታል።',
    },
    points: [
      {
        en: 'Painless local anesthesia and gentle care for anxious patients',
        am: 'ህመም የሌለው ማደንዘዣ እና ፍርሃት ላለባቸው ታካሚዎች ልዩ እንክብካቤ',
      },
      {
        en: 'Hospital-grade sterilization and digital X-ray diagnostics',
        am: 'በከፍተኛ ደረጃ የጸዱ መሳሪያዎች እና ዲጂታል ኤክስ-ሬይ ምርመራ',
      },
      {
        en: 'Clear treatment estimates explained upfront before procedures',
        am: 'ህክምና ከመጀመሩ በፊት ግልጽ የዋጋ እና የህክምና ዕቅድ ማብራሪያ',
      },
      {
        en: 'Continuous emergency availability from 8:10 AM until 6:00 AM',
        am: 'ከጠዋቱ 2:10 እስከ ሌሊቱ 12:00 ድረስ የማያቋርጥ የድንገተኛ አገልግሎት',
      },
    ],
    imageAlt: {
      en: 'Dentist consulting warmly with a patient inside Zowie Dental Clinic',
      am: 'በዞዊ የጥርስ ክሊኒክ ውስጥ ሐኪም ከታካሚ ጋር በትህትና ሲነጋገሩ',
    },
    imageTitle: {
      en: 'Calm, Patient-First Dental Consultation',
      am: 'ታካሚን ያማከለ የጥርስ ህክምና ምክር',
    },
  },
  modal: {
    selectedServiceLabel: {
      en: 'Selected Dental Service',
      am: 'የተመረጠው የህክምና አይነት',
    },
    changeServiceLabel: {
      en: 'Change service',
      am: 'አገልግሎት ቀይር',
    },
    subtitle: {
      en: 'Complete your details below for immediate reception confirmation.',
      am: 'ፈጣን ማረጋገጫ ለማግኘት ከታች ያሉትን መረጃዎች ይሙሉ።',
    },
    nameLabel: { en: 'Full Name', am: 'ሙሉ ስም' },
    namePlaceholder: { en: 'e.g. Abebe Kebede', am: 'ለምሳሌ፡ አበበ ከበደ' },
    phoneLabel: { en: 'Phone Number', am: 'ስልክ ቁጥር' },
    phonePlaceholder: { en: 'e.g. 091 391 4088', am: 'ለምሳሌ፡ 091 391 4088' },
    dateLabel: { en: 'Preferred Date', am: 'ቀን' },
    timeLabel: { en: 'Preferred Time Slot', am: 'የሚመርጡት ሰዓት' },
    notesLabel: { en: 'Optional Notes', am: 'ተጨማሪ ማስታወሻ (አማራጭ)' },
    notesPlaceholder: {
      en: 'Any toothache details, questions, or preferences...',
      am: 'ስለ ህመምዎ፣ ጥያቄዎ ወይም ልዩ ፍላጎትዎ ይጻፉ...',
    },
    primaryBtn: { en: 'Confirm Website Booking', am: 'በድረ-ገጽ ቀጠሮውን አረጋግጥ' },
    secondaryBtn: { en: 'Book via Telegram Bot', am: 'በቴሌግራም ቦት ይያዙ' },
    closeLabel: { en: 'Close booking window', am: 'መስኮቱን ዝጋ' },
    errors: {
      name: {
        en: 'Please enter your full name so our clinic desk can register your visit.',
        am: 'እባክዎ የክሊኒካችን መዝገብ ቤት እንዲመዘግብዎ ሙሉ ስምዎን ያስገቡ።',
      },
      phone: {
        en: 'Please enter a valid mobile phone number (e.g., 091 391 4088).',
        am: 'እባክዎ ትክክለኛ የስልክ ቁጥር ያስገቡ (ለምሳሌ፡ 091 391 4088)።',
      },
      dateTime: {
        en: 'Please choose your preferred appointment date and time slot.',
        am: 'እባክዎ የሚመርጡትን ቀን እና ሰዓት ይምረጡ።',
      },
    },
    receipt: {
      badge: { en: 'Website Booking Confirmed', am: 'ቀጠሮዎ ተረጋግጧል' },
      refLabel: { en: 'Receipt ID', am: 'የደረሰኝ ቁጥር' },
      heading: {
        en: 'Your Appointment Is Confirmed',
        am: 'ቀጠሮዎ በተሳካ ሁኔታ ተመዝግቧል',
      },
      subtext: {
        en: 'Our reception desk in Addisu Gebeya has logged your visit and will reach out if needed:',
        am: 'በአዲሱ ገበያ የሚገኘው ክሊኒካችን ቀጠሮዎን መዝግቧል፤ አስፈላጊ ከሆነ በስልክዎ ይደውሉልዎታል፡',
      },
      serviceRow: { en: 'Service', am: 'አገልግሎት' },
      nameRow: { en: 'Patient', am: 'ታካሚ' },
      phoneRow: { en: 'Phone', am: 'ስልክ' },
      dateRow: { en: 'Date', am: 'ቀን' },
      timeRow: { en: 'Time Slot', am: 'ሰዓት' },
      notesRow: { en: 'Notes', am: 'ማስታወሻ' },
      doneBtn: { en: 'Done', am: 'ተመለስ' },
      anotherBtn: { en: 'Book Another', am: 'ሌላ ቀጠሮ ይያዙ' },
    },
  },
  booking: {
    kicker: { en: 'Appointments & Walk-In Scheduling', am: 'ቀጠሮ እና የክሊኒክ ምዝገባ' },
    heading: {
      en: 'Book Your Visit Online or via Telegram',
      am: 'በድረ-ገጽ ወይም በቴሌግራም ቀጠሮ ይያዙ',
    },
    subheading: {
      en: 'Reserve a daytime consultation or late-night emergency slot in Addisu Gebeya. No prepayment required.',
      am: 'በአዲሱ ገበያ የቀን ምርመራ ወይም የሌሊት ድንገተኛ ሰዓት ይምረጡ። ቅድመ ክፍያ አያስፈልግም።',
    },
    formTitle: { en: 'Website Appointment Form', am: 'የድረ-ገጽ ቀጠሮ መመዝገቢያ' },
    formSubtitle: {
      en: 'Instant confirmation · Daytime & late-night slots available',
      am: 'ፈጣን ማረጋገጫ · የቀን እና የሌሊት ሰዓቶች ይገኛሉ',
    },
    nameLabel: { en: 'Full Name', am: 'ሙሉ ስም' },
    namePlaceholder: { en: 'e.g. Abebe Kebede', am: 'ለምሳሌ፡ አበበ ከበደ' },
    phoneLabel: { en: 'Phone Number', am: 'ስልክ ቁጥር' },
    phonePlaceholder: { en: 'e.g. 091 391 4088', am: 'ለምሳሌ፡ 091 391 4088' },
    serviceLabel: { en: 'Dental Service', am: 'የህክምና አይነት' },
    generalOption: {
      en: 'General Checkup & X-Ray',
      am: 'አጠቃላይ የጥርስ ምርመራ እና ኤክስ-ሬይ',
    },
    dateLabel: { en: 'Preferred Date', am: 'ቀን' },
    timeLabel: {
      en: 'Preferred Time Slot',
      am: 'የሚመርጡት ሰዓት',
    },
    submitBtn: { en: 'Confirm Website Booking', am: 'በድረ-ገጽ ቀጠሮውን አረጋግጥ' },
    walkInNote: {
      en: 'Walk-ins welcome daily · 8:10 AM – 6:00 AM',
      am: 'ያለ ቀጠሮም መምጣት ይችላሉ · ከጠዋቱ 2:10 – ሌሊቱ 12:00',
    },
    errors: {
      name: {
        en: 'Please enter your full name so our clinic desk can register your visit.',
        am: 'እባክዎ የክሊኒካችን መዝገብ ቤት እንዲመዘግብዎ ሙሉ ስምዎን ያስገቡ።',
      },
      phone: {
        en: 'Please enter a valid mobile phone number (e.g., 091 391 4088).',
        am: 'እባክዎ ትክክለኛ የስልክ ቁጥር ያስገቡ (ለምሳሌ፡ 091 391 4088)።',
      },
      dateTime: {
        en: 'Please choose your preferred appointment date and time.',
        am: 'እባክዎ የሚመርጡትን ቀን እና ሰዓት ይምረጡ።',
      },
    },
    confirmation: {
      badge: { en: 'Confirmed', am: 'ተረጋግጧል' },
      refLabel: { en: 'Ref', am: 'መለያ' },
      heading: {
        en: 'Appointment Request Confirmed',
        am: 'ቀጠሮዎ በተሳካ ሁኔታ ተመዝግቧል',
      },
      messagePrefix: {
        en: 'Thank you,',
        am: 'እናመሰግናለን፣',
      },
      messageSuffix: {
        en: 'Our reception desk in Addisu Gebeya has received your request and will call if any timing adjustment is needed:',
        am: 'በአዲሱ ገበያ የሚገኘው የእንግዳ መቀበያ ክፍላችን ጥያቄዎን ተቀብሏል፤ የሰዓት ማስተካከያ ካስፈለገ በዚህ ስልክ ይደውሉልዎታል፡',
      },
      bookAnother: {
        en: 'Book Another Appointment',
        am: 'ሌላ ቀጠሮ ይያዙ',
      },
    },
    telegramCard: {
      heading: {
        en: 'Prefer Telegram? Book in 10 seconds via our 24/7 Telegram Bot',
        am: 'ቴሌግራምን ይመርጣሉ? በ10 ሰከንድ ውስጥ በ24/7 የቴሌግራም ቦታችን ቀጠሮ ይያዙ',
      },
      description: {
        en: 'Message Zowie Dental Clinic directly on Telegram to select your treatment, pick a daytime or late-night emergency slot, and receive directions to Addisu Gebeya.',
        am: 'ህክምናዎን ለመምረጥ፣ የቀን ወይም የሌሊት ድንገተኛ ሰዓት ለመያዝ እና የአዲሱ ገበያ አድራሻችንን ለማግኘት በቴሌግራም ቦታችን በቀጥታ ይመዝገቡ።',
      },
      steps: [
        {
          en: 'Open our Telegram bot and choose Amharic or English.',
          am: 'የቴሌግራም ቦታችንን ከፍተው አማርኛ ወይም እንግሊዝኛ ይምረጡ።',
        },
        {
          en: 'Pick your dental service and preferred arrival hour.',
          am: 'የሚፈልጉትን የህክምና አይነት እና የመምጫ ሰዓት ይምረጡ።',
        },
        {
          en: 'Get instant confirmation and our Addisu Gebeya map pin.',
          am: 'ፈጣን ማረጋገጫ እና የአዲሱ ገበያ ካርታ አድራሻ ያግኙ።',
        },
      ],
      button: {
        en: 'Book via Telegram Bot',
        am: 'በቴሌግራም ቦት ይያዙ',
      },
      urgentPrompt: {
        en: 'Need urgent pain relief right now?',
        am: 'አሁኑኑ ድንገተኛ እርዳታ ይፈልጋሉ?',
      },
      callPrefix: {
        en: 'Call',
        am: 'ይደውሉ',
      },
    },
  },
  footer: {
    tagline: {
      en: 'Modern, painless family and emergency dental clinic serving Addisu Gebeya, Gulele, and greater Addis Ababa.',
      am: 'በአዲሱ ገበያ፣ ጉለሌ እና በመላው አዲስ አበባ ለቤተሰብ እና ለድንገተኛ ታካሚዎች ዘመናዊና ያለ ህመም የጥርስ ህክምና የሚሰጥ ክሊኒክ።',
    },
    locationLabel: { en: 'Location', am: 'አድራሻ' },
    phoneLabel: { en: 'Phone', am: 'ስልክ' },
    phoneSub: { en: 'Calls & urgent dental inquiries', am: 'ለጥሪ እና ለድንገተኛ ጉዳዮች' },
    hoursLabel: { en: 'Clinic Hours', am: 'የስራ ሰዓት' },
    hoursSub: { en: 'Includes late-night emergency care', am: 'የሌሊት ድንገተኛ ህክምናን ያካትታል' },
    rights: {
      en: 'All rights reserved.',
      am: 'መብቱ በህግ የተጠበቀ ነው።',
    },
  },
};
