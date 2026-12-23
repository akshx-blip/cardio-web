import type {
  CardiacProcedure,
  ComparisonTier,
  DoctorProfile,
  FacilitySlide,
  GalleryPhoto,
  GeneralTreatment,
  IntentShortcut,
  MilestoneStat,
  PatientReview,
  VideoTestimonial,
} from '../types/cardiology';

export const CLINIC_INFO = {
  name: 'Aarogya Heart & Vascular Centre',
  shortName: 'Aarogya Heart',
  tagline: 'Advanced Cardiac Care',
  subtitle: 'Advanced Cardiac Care · 4.9★ Google Rated · NABH Accredited',
  address: 'Sector 14, MG Road, Civil Lines, Prayagraj – 211001',
  addressLine1: '14, MG Road, Civil Lines',
  addressLine2: 'Prayagraj, Uttar Pradesh – 211001',
  landmark: 'Opposite Botanical Gardens Gate 2, Near Subhash Chauraha',
  phoneDisplay: '+91 532 240 8820',
  phoneHref: 'tel:+915322408820',
  whatsappNumber: '919839004420',
  whatsappDisplay: '+91 98390 04420',
  emergencyDisplay: '+91 532 240 8899',
  emergencyHref: 'tel:+915322408899',
  email: 'care@aarogyaheart.in',
  hoursShort: 'Mon–Sat · 9:00 AM – 8:00 PM | 24×7 Emergency',
  hoursFull: [
    { day: 'Monday – Saturday', time: '9:00 AM – 8:00 PM (OPD & Diagnostics)' },
    { day: 'Sunday', time: '10:00 AM – 2:00 PM (By Appointment)' },
    { day: 'Cardiac Emergency', time: 'Open 24 × 7 (Cath Lab On-Call)' },
  ],
  rating: '4.9',
  reviewCount: '1,420+',
  googleReviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Aarogya+Heart+Vascular+Centre+Civil+Lines+Prayagraj',
  youtubeUrl: 'https://www.youtube.com/',
  instagramUrl: 'https://www.instagram.com/',
  mapsEmbedUrl: 'https://maps.google.com/?q=Civil+Lines+Prayagraj+211001',
};

export const HERO_IMAGE = '/images/hero-clinic.png';

export const INTENT_SHORTCUTS: IntentShortcut[] = [
  {
    id: 'chest-pain',
    title: 'Chest pain or fatigue',
    subtitle: 'Same-day ECG, echo & evaluation',
    actionLabel: 'Consult a Cardiologist',
    targetId: 'doctors',
    iconName: 'alert-circle',
    preselectService: 'Chest Pain Evaluation',
  },
  {
    id: 'routine-checkup',
    title: 'Routine checkup',
    subtitle: 'Age-smart screening for calm peace of mind',
    actionLabel: 'Preventive Screening',
    targetId: 'procedures',
    iconName: 'heart-handshake',
    preselectService: 'Preventive Executive Heart Check',
  },
  {
    id: 'bp-cholesterol',
    title: 'High BP / Cholesterol',
    subtitle: 'Tailored risk plans & ongoing monitoring',
    actionLabel: 'Lipid & BP Care',
    targetId: 'general-care',
    iconName: 'activity',
    preselectService: 'Hypertension Management',
  },
  {
    id: 'second-opinion',
    title: 'Second opinion',
    subtitle: 'Unbiased review of angiograms & reports',
    actionLabel: 'Interventional Review',
    targetId: 'contact',
    iconName: 'file-search',
    preselectService: 'Second Opinion Reviews',
  },
];

export const PATIENT_REVIEWS: PatientReview[] = [
  {
    id: 'rev-1',
    name: 'Rajeshwari Mishra',
    location: 'Civil Lines, Prayagraj',
    rating: 5,
    date: '2 weeks ago',
    category: 'Angioplasty',
    treatment: 'Coronary Angiography & Stenting',
    quote:
      'Dr. Deshmukh sat with our entire family for thirty minutes before the angiography. He showed us the exact scan images in calm, plain Hindi and English so we never felt rushed or frightened. My father walked comfortably the very next afternoon.',
    verified: true,
  },
  {
    id: 'rev-2',
    name: 'Suresh Chandra Verma',
    location: 'Katra, Prayagraj',
    rating: 5,
    date: '1 month ago',
    category: 'Diagnostics',
    treatment: '2D Echo & TMT Screening',
    quote:
      'The clinic feels nothing like a noisy hospital. The echo suite is warm, spotless, and soothing. Dr. Meera Nair explained every valve reading patiently and delivered digital reports straight to my phone before I even left.',
    verified: true,
  },
  {
    id: 'rev-3',
    name: 'Nandini Srivastava',
    location: 'Tagore Town, Prayagraj',
    rating: 5,
    date: '1 month ago',
    category: 'Preventive Care',
    treatment: 'Preventive Executive Heart Check',
    quote:
      'Booked a preventive check for both parents and myself. Zero unnecessary tests, crystal-clear lipid targets, and a gentle dietary roadmap instead of just piling on tablets. Truly thoughtful cardiac care.',
    verified: true,
  },
  {
    id: 'rev-4',
    name: 'Alok Kumar Tiwari',
    location: 'George Town, Prayagraj',
    rating: 5,
    date: '2 months ago',
    category: 'Angioplasty',
    treatment: 'Post-Angioplasty Recovery',
    quote:
      'After my emergency stenting, the nursing team checked in on my BP and medicines every week during the first month. That steady follow-up gave my wife and children immense confidence.',
    verified: true,
  },
  {
    id: 'rev-5',
    name: 'Farhana Siddiqui',
    location: 'Lukerganj, Prayagraj',
    rating: 5,
    date: '2 months ago',
    category: 'Diagnostics',
    treatment: 'Holter Monitoring & Arrhythmia',
    quote:
      'I had been anxious about fluttering heartbeats for six months. Dr. Rohan Kulkarni arranged a 24-hour Holter monitor, pinpointed a benign rhythm pattern, and reassured me completely without over-medicating.',
    verified: true,
  },
  {
    id: 'rev-6',
    name: 'Pradeep Agarwal',
    location: 'Naini, Prayagraj',
    rating: 5,
    date: '3 months ago',
    category: 'Preventive Care',
    treatment: 'Diabetes & Cardiac Risk Review',
    quote:
      'Having my sugar, blood pressure, and heart function reviewed together under one roof changed how I manage my health. Unhurried doctors and polite staff at every counter.',
    verified: true,
  },
];

export const VIDEO_TESTIMONIALS: VideoTestimonial[] = [
  {
    id: 'vid-1',
    patientName: 'Harishankar & Sunita Gupta',
    title: 'Walking pain-free 3 months after radial angioplasty',
    duration: '2:18',
    category: 'Angioplasty',
    summary: 'How clear family counselling turned an anxious diagnosis into a calm, steady recovery.',
    quote:
      '“We came in expecting panic, and left with a clear roadmap. Every nurse knew our father by name.”',
    thumbnail: '/images/facility-recovery.png',
  },
  {
    id: 'vid-2',
    patientName: 'Dr. Ritu Bhargava',
    title: 'Why I choose Aarogya for my annual Echo & TMT check',
    duration: '1:45',
    category: 'Diagnostics',
    summary: 'A physician-patient shares her experience with the non-invasive imaging suite.',
    quote:
      '“From zero wait times to crisp Doppler reporting, the clinical discipline here is remarkable.”',
    thumbnail: '/images/facility-echo.png',
  },
  {
    id: 'vid-3',
    patientName: 'Devendra Pratap Singh',
    title: 'Managing high blood pressure before it became urgent',
    duration: '2:04',
    category: 'Preventive Care',
    summary: 'Small lifestyle adjustments guided by ambulatory BP tracking and quarterly check-ins.',
    quote:
      '“My morning readings dropped from 158/96 to a steady 122/78 in fourteen weeks without stress.”',
    thumbnail: '/images/facility-consultation.png',
  },
];

export const SPECIALIZED_PROCEDURES: CardiacProcedure[] = [
  {
    id: 'coronary-angiography',
    number: '01',
    title: 'Coronary Angiography',
    tag: 'Precision Imaging',
    group: 'Interventional Procedures',
    shortDescription:
      'High-definition, low-radiation radial imaging to map coronary artery blood flow with minimal discomfort.',
    fullDescription:
      'Performed through a tiny wrist (radial) access point under local anaesthesia, our digital coronary angiography identifies exact blockages or narrowing so treatment decisions are strictly evidence-based.',
    duration: '20 – 30 mins (day-care observation: 3–4 hrs)',
    preparation: '4 hours light fasting; continue regular BP/heart medicines unless advised otherwise.',
    recovery: 'Walk home the same evening with a light wrist compression band.',
    idealFor: [
      'Unexplained chest discomfort or breathlessness',
      'Abnormal TMT or stress echocardiography findings',
      'Detailed pre-operative or second-opinion evaluation',
    ],
    iconName: 'scan-heart',
  },
  {
    id: 'angioplasty-pci',
    number: '02',
    title: 'Angioplasty & Stenting (PCI)',
    tag: 'Minimally Invasive',
    group: 'Interventional Procedures',
    shortDescription:
      'Gentle catheter-guided opening of narrowed coronary arteries with latest-generation drug-eluting stents.',
    fullDescription:
      'Our senior interventional team restores healthy blood flow using ultra-thin drug-eluting stents, supported by real-time intravascular imaging when needed for durable, long-term vessel patency.',
    duration: '45 – 75 mins',
    preparation: 'Pre-procedure blood panel, renal function check, and guided medication briefing.',
    recovery: 'Overnight monitored stay; gentle walking begins within 12–18 hours.',
    idealFor: [
      'Significant coronary artery blockages (>70%)',
      'Acute coronary syndromes & unstable angina',
      'Persistent angina despite optimal medical therapy',
    ],
    iconName: 'activity',
  },
  {
    id: 'pacemaker-icd',
    number: '03',
    title: 'Pacemaker & ICD Implantation',
    tag: 'Rhythm Support',
    group: 'Rhythm & Chronic Care',
    shortDescription:
      'Discreet, MRI-conditional pacemaker, ICD, and CRT devices implanted with meticulous device programming.',
    fullDescription:
      'For slow heart rates (bradycardia), fainting spells, or dangerous arrhythmias, we implant modern compact pacing and defibrillator devices followed by structured lifetime device-clinic tuning.',
    duration: '60 – 90 mins',
    preparation: 'ECG/Holter review, antibiotic prophylaxis, and fasting from midnight.',
    recovery: '1–2 days short stay; return to quiet daily routines within a week.',
    idealFor: [
      'Complete heart block or severe sinus node slowdown',
      'Recurrent dizziness or syncope episodes',
      'Heart failure resynchronization & sudden-arrest protection',
    ],
    iconName: 'cpu',
  },
  {
    id: 'echo-doppler',
    number: '04',
    title: '2D Echocardiography & Doppler',
    tag: 'Structural Scan',
    group: 'Diagnostics & Prevention',
    shortDescription:
      'Zero-radiation colour Doppler ultrasound assessing heart chambers, pumping capacity, and valve health.',
    fullDescription:
      'Performed by dedicated non-invasive cardiologists in a calm, softly lit room, our 2D & Strain Echo detects early wall-motion changes, valve leaks, and blood-flow pressures with crisp precision.',
    duration: '20 – 30 mins',
    preparation: 'No fasting needed; wear comfortable two-piece clothing.',
    recovery: 'Immediate return to routine with same-day cardiologist report.',
    idealFor: [
      'Baseline heart muscle & pumping (EF%) assessment',
      'Heart murmur or valve disease follow-up',
      'Hypertension & diabetes organ-protection screening',
    ],
    iconName: 'waves',
  },
  {
    id: 'tmt-stress-echo',
    number: '05',
    title: 'TMT & Stress Echo Testing',
    tag: 'Exercise Diagnostics',
    group: 'Diagnostics & Prevention',
    shortDescription:
      'Monitored treadmill ECG and stress echocardiography revealing how the heart responds to exertion.',
    fullDescription:
      'Supervised directly by a cardiologist and cardiac technician, our graded treadmill protocols catch hidden exertion-induced ischaemia and establish safe aerobic exercise ceilings.',
    duration: '25 – 35 mins',
    preparation: 'Light meal 2 hours prior; wear walking shoes; confirm beta-blocker pause with doctor.',
    recovery: '5–10 minutes quiet cooldown followed by immediate verbal briefing.',
    idealFor: [
      'Chest tightness during brisk walking or stairs',
      'Pre-marathon or fitness clearance above age 40',
      'Annual review for known coronary risk factors',
    ],
    iconName: 'heart-pulse',
  },
  {
    id: 'electrophysiology',
    number: '06',
    title: 'Electrophysiology & Arrhythmia Care',
    tag: 'Heartbeat Regulation',
    group: 'Rhythm & Chronic Care',
    shortDescription:
      'Focused evaluation and tailored therapy for palpitations, atrial fibrillation, and irregular rhythms.',
    fullDescription:
      'Combining extended Holter patches, rhythm mapping, and medication precision, our EP specialist resolves racing or skipped beats with clarity and long-term stroke prevention strategies.',
    duration: '30 – 45 mins consultation / tailored procedure time',
    preparation: 'Bring any past ECG strips, smartwatch rhythm logs, or Holter summaries.',
    recovery: 'Outpatient evaluation with personalized symptom-tracking plan.',
    idealFor: [
      'Frequent palpitations or fluttering sensations',
      'Atrial fibrillation & stroke-risk balancing',
      'Unexplained fainting or light-headedness',
    ],
    iconName: 'zap',
  },
  {
    id: 'heart-failure-clinic',
    number: '07',
    title: 'Heart Failure Management Clinic',
    tag: 'Long-Term Recovery',
    group: 'Rhythm & Chronic Care',
    shortDescription:
      'Structured multidisciplinary clinic guiding fluid balance, modern guideline therapy, and stamina recovery.',
    fullDescription:
      'Led by a dedicated heart failure specialist and rehab physician, we help patients stay out of hospital wards through smart weight monitoring, optimized medications, and gentle graded conditioning.',
    duration: '40 mins initial comprehensive care plan',
    preparation: 'Carry discharge summaries, recent echo, kidney panel, and current pill list.',
    recovery: 'Ongoing fortnightly/monthly tele-check-ins and family education.',
    idealFor: [
      'Reduced ejection fraction (weakened pumping function)',
      'Swelling in ankles or waking breathless at night',
      'Post-hospitalization stabilization & medicine tuning',
    ],
    iconName: 'shield-plus',
  },
  {
    id: 'preventive-heart-check',
    number: '08',
    title: 'Preventive Executive Heart Check',
    tag: 'Early Detection',
    group: 'Diagnostics & Prevention',
    shortDescription:
      'Thoughtful half-day cardiac audit uniting blood biomarkers, ECG, 2D Echo, TMT, and cardiologist review.',
    fullDescription:
      'Designed without fluff or unnecessary scans—our preventive check evaluates lipid sub-fractions, HbA1c, hs-CRP, blood pressure patterns, and structural imaging to map your 10-year heart outlook.',
    duration: '2.5 – 3 hours (single morning visit)',
    preparation: '10–12 hours overnight fasting (plain water allowed).',
    recovery: 'Walk out with a printed & digital Heart Health Dossier plus diet consultation.',
    idealFor: [
      'Adults aged 30+ with family history of heart disease',
      'High-stress desk professionals or frequent travellers',
      'Proactive annual baseline monitoring',
    ],
    iconName: 'stethoscope',
  },
];

export const GENERAL_TREATMENTS: GeneralTreatment[] = [
  {
    id: 'hypertension',
    title: 'Hypertension Management',
    category: 'Prevention & Risk',
    description: 'Home-reading calibration, secondary cause screening, and gentle low-dose medicine regimens.',
    typicalVisit: '25 mins',
    highlights: ['BP trend logging', 'Salt & sleep coaching', 'Organ protection checks'],
  },
  {
    id: 'cholesterol-lipid',
    title: 'Cholesterol & Lipid Clinic',
    category: 'Prevention & Risk',
    description: 'Nuanced ApoB, Lp(a), and LDL risk stratification beyond basic cholesterol reports.',
    typicalVisit: '25 mins',
    highlights: ['Family lipid risk', 'Balanced statin dosing', 'Indian dietary swaps'],
  },
  {
    id: 'ecg-holter',
    title: 'ECG & Holter Monitoring',
    category: 'Diagnostics & Monitoring',
    description: '12-lead digital ECG and discreet 24-to-72 hour wearable Holter rhythm recording.',
    typicalVisit: '15–20 mins hookup',
    highlights: ['Shower-friendly patch', 'Beat-by-beat audit', 'Same-day cardiologist notes'],
  },
  {
    id: 'abpm',
    title: 'Ambulatory BP Monitoring',
    category: 'Diagnostics & Monitoring',
    description: 'Automated 24-hour cuff profiling to spot white-coat spikes and masked night-time BP.',
    typicalVisit: '15 mins fitting',
    highlights: ['Day vs night dip check', 'Precision medicine timing', 'Printed trend curve'],
  },
  {
    id: 'post-bypass-rehab',
    title: 'Post-Bypass Rehabilitation',
    category: 'Chronic & Recovery',
    description: 'Safe, supervised mobility, breathing exercises, and confidence building after CABG surgery.',
    typicalVisit: '45 mins session',
    highlights: ['Graded walking plans', 'Sternal care guidance', 'Nutrition & mood support'],
  },
  {
    id: 'womens-heart',
    title: "Women's Heart Health",
    category: 'Prevention & Risk',
    description: 'Dedicated care for pregnancy-related BP, perimenopause risk shifts, and subtle symptoms.',
    typicalVisit: '30 mins',
    highlights: ['Post-partum BP review', 'Hormonal risk profiling', 'Iron & thyroid checks'],
  },
  {
    id: 'diabetes-cardiac',
    title: 'Diabetes & Cardiac Risk',
    category: 'Prevention & Risk',
    description: 'Integrated sugar-heart protection protocols using modern kidney- and heart-safe therapies.',
    typicalVisit: '30 mins',
    highlights: ['HbA1c + lipid alignment', 'Silent ischaemia screening', 'Joint diet roadmap'],
  },
  {
    id: 'rheumatic-heart',
    title: 'Rheumatic Heart Care',
    category: 'Chronic & Recovery',
    description: 'Compassionate long-term valve tracking, prophylaxis reminders, and timing guidance.',
    typicalVisit: '30 mins',
    highlights: ['Serial Doppler tracking', 'Antibiotic guidance', 'Pregnancy safety planning'],
  },
  {
    id: 'chest-pain-eval',
    title: 'Chest Pain Evaluation',
    category: 'Diagnostics & Monitoring',
    description: 'Calm, rapid triage distinguishing muscular, acidity, anxiety, and true cardiac causes.',
    typicalVisit: 'Same-day priority',
    highlights: ['Instant ECG & troponin', 'Focused echo check', 'Clear discharge advice'],
  },
  {
    id: 'second-opinion',
    title: 'Second Opinion Reviews',
    category: 'Chronic & Recovery',
    description: 'Transparent, unhurried review of angiogram CDs, stent advisories, and bypass proposals.',
    typicalVisit: '35 mins review',
    highlights: ['Frame-by-frame CD audit', 'Conservative options first', 'Written summary note'],
  },
];

export const COMPARISON_TIERS: ComparisonTier[] = [
  {
    id: 'preventive',
    title: 'Preventive Screening',
    subtitle: 'Catch silent risks early',
    purpose: 'Establish baseline heart health, uncover hidden BP, sugar, or cholesterol tendencies, and build calm habits.',
    duration: '2 – 3 hours (Single morning)',
    considerWhen: 'You feel well but are 30+, have family history, or want an annual structured audit.',
    included: [
      'Complete lipid & HbA1c biomarkers',
      '12-Lead Digital ECG & BP profile',
      'Screening 2D Echocardiography',
      'Plain-language cardiologist consult',
    ],
    ctaLabel: 'Book Preventive Check',
    bookingService: 'Preventive Executive Heart Check',
  },
  {
    id: 'diagnostic',
    title: 'Diagnostic Imaging',
    subtitle: 'Clarity for active symptoms',
    purpose: 'Pinpoint the root cause of chest tightness, palpitations, dizziness, or breathless climbs with zero guesswork.',
    duration: '30 – 90 minutes (Same-day report)',
    considerWhen: 'You notice new fatigue, fluttering heartbeats, or abnormal routine test numbers.',
    included: [
      'Focused Colour Doppler & Strain Echo',
      'Supervised TMT / Stress Echocardiography',
      '24-Hour Holter or ABPM patch option',
      'Direct action plan with senior specialist',
    ],
    recommended: true,
    ctaLabel: 'Schedule Diagnostic Visit',
    bookingService: '2D Echocardiography & Doppler',
  },
  {
    id: 'interventional',
    title: 'Interventional Care',
    subtitle: 'Restoring healthy flow & rhythm',
    purpose: 'Minimally invasive radial procedures to open blocked arteries or stabilize irregular heart rhythms safely.',
    duration: 'Day-care to 2-day monitored stay',
    considerWhen: 'Scans confirm significant artery narrowing, severe valve disease, or slow/unsafe rhythms.',
    included: [
      'Low-radiation digital Cath Lab imaging',
      'Radial-first angiography & PCI stenting',
      'MRI-conditional pacemaker & ICD care',
      'Structured family briefing & follow-up',
    ],
    ctaLabel: 'Request Interventional Review',
    bookingService: 'Coronary Angiography',
  },
];

export const CARE_PILLARS = [
  {
    title: 'Digital Echo & Cath Lab',
    description: 'Low-radiation Siemens-grade angiography and crisp Doppler ultrasound calibrated quarterly.',
  },
  {
    title: 'Evidence-Based Protocols',
    description: 'Aligned with ACC/AHA & Cardiological Society of India guidelines—no unnecessary procedures.',
  },
  {
    title: 'Coordinated Cardiac Team',
    description: 'Interventionalists, EP specialists, rehab physicians, and nurses reviewing complex cases together.',
  },
];

export const TRUST_TAGS = [
  '24×7 Emergency Support',
  'Cashless Insurance Desk',
  'Digital Reports',
  'Family Counselling',
];

export const MILESTONE_STATS: MilestoneStat[] = [
  {
    id: 'patients',
    value: 18400,
    suffix: '+',
    label: 'Patients Evaluated',
    sublabel: 'Across Prayagraj & Eastern UP',
  },
  {
    id: 'procedures',
    value: 4200,
    suffix: '+',
    label: 'Angiographies & Procedures',
    sublabel: 'Radial-first safety record',
  },
  {
    id: 'scans',
    value: 12600,
    suffix: '+',
    label: 'Echo & TMT Scans',
    sublabel: 'Zero-rush cardiologist reporting',
  },
  {
    id: 'years',
    value: 15,
    suffix: '+',
    label: 'Years of Cardiac Care',
    sublabel: 'NABH accredited heart centre',
  },
];

export const ABOUT_CAROUSEL_SLIDES = [
  {
    id: 'about-1',
    image: '/images/facility-consultation.png',
    label: 'Consultation Chamber',
    caption: 'Quiet, sunlit chambers built for unhurried 30-minute conversations with your family.',
  },
  {
    id: 'about-2',
    image: '/images/facility-echo.png',
    label: '2D Echo & Diagnostics Suite',
    caption: 'Gentle indirect lighting and high-definition colour Doppler cardiac ultrasound.',
  },
  {
    id: 'about-3',
    image: '/images/facility-cathlab.png',
    label: 'Digital Cath Lab Console',
    caption: 'Low-radiation robotic C-arm angiography designed around radial wrist procedures.',
  },
  {
    id: 'about-4',
    image: '/images/facility-recovery.png',
    label: 'Cardiac Recovery Wing',
    caption: 'Calm private suites welcoming family presence throughout post-procedure rest.',
  },
];

export const CARE_PHILOSOPHY = [
  {
    title: 'Unhurried Consultations',
    description: 'We listen to your story, sleep, stress, and fears before touching a prescription pad.',
  },
  {
    title: 'Conservative First Approach',
    description: 'Medications and lifestyle guidance are prioritized whenever evidence supports avoiding procedures.',
  },
  {
    title: 'Coordinated Family Support',
    description: 'Every scan is explained clearly to loved ones so recovery feels calm and shared at home.',
  },
];

export const FACILITY_SLIDES: FacilitySlide[] = [
  {
    id: 'fac-cathlab',
    indexLabel: '01 / 04',
    title: 'Digital Low-Radiation Cath Lab',
    subtitle: 'Precision Interventional Suite',
    description:
      'Engineered with modern flat-panel angiography detectors delivering crisp coronary visualization at significantly reduced radiation doses, paired with warm acoustic paneling to ease patient anxiety.',
    image: '/images/facility-cathlab.png',
    specs: ['Radial-First Workflow', 'Reduced Radiation Dose', 'Integrated Control Room'],
  },
  {
    id: 'fac-echo',
    indexLabel: '02 / 04',
    title: 'Non-Invasive Echo & TMT Suite',
    subtitle: 'High-Resolution Diagnostics',
    description:
      'Equipped with advanced 2D Colour Doppler, strain imaging, and monitored treadmill ergonomics inside a calm, glare-free room so heart evaluations feel serene and reassuring.',
    image: '/images/facility-echo.png',
    specs: ['Strain & Doppler Echo', 'Graded TMT Protocols', 'Same-Day Digital Reports'],
  },
  {
    id: 'fac-holter',
    indexLabel: '03 / 04',
    title: 'Holter & ECG Monitoring Desk',
    subtitle: 'Continuous Rhythm Lab',
    description:
      'Dedicated rhythm workstation for instant 12-lead ECGs, 24–72 hour wearable Holter patches, and ambulatory BP monitoring—seamlessly linked to our electrophysiology desk.',
    image: '/images/facility-holter.png',
    specs: ['Wearable Holter Patches', '24-Hr ABPM Calibration', 'Direct EP Review'],
  },
  {
    id: 'fac-recovery',
    indexLabel: '04 / 04',
    title: 'Private Cardiac Recovery Lounge',
    subtitle: 'Family-Centred Rest Suites',
    description:
      'Sunlit, quiet private suites with soft ivory linens, ergonomic seating for family companions, continuous bedside telemetry, and attentive cardiac nursing at every step.',
    image: '/images/facility-recovery.png',
    specs: ['Central Telemetry Watch', 'Family Seating Lounge', 'Warm Natural Daylight'],
  },
];

export const FACILITY_HIGHLIGHTS = [
  'Low-Radiation Cath Lab',
  'Dedicated Heart Failure Desk',
  '24×7 Cardiac Monitoring',
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    title: 'Welcome Gallery & Lounge',
    caption: 'Calm lime-plaster interiors and botanical greenery designed to lower clinic anxiety from the moment you arrive.',
    area: 'Ground Floor Atrium',
    image: '/images/hero-clinic.png',
  },
  {
    id: 'gal-2',
    title: 'Senior Consultation Chamber',
    caption: 'Warm oak desk and spacious family seating built for clear, unhurried report discussions.',
    area: 'Wing A · OPD',
    image: '/images/facility-consultation.png',
  },
  {
    id: 'gal-3',
    title: '2D Echo & Doppler Room',
    caption: 'Softly lit non-invasive imaging suite delivering high-resolution structural heart assessments.',
    area: 'Diagnostics Floor',
    image: '/images/facility-echo.png',
  },
  {
    id: 'gal-4',
    title: 'Digital Cath Lab Suite',
    caption: 'Low-radiation flat-panel angiography suite optimized for safe radial-access procedures.',
    area: 'Interventional Wing',
    image: '/images/facility-cathlab.png',
  },
  {
    id: 'gal-5',
    title: 'ECG & Holter Monitoring Desk',
    caption: 'Organized wearable rhythm station handling rapid ECGs, Holter fitting, and ABPM reviews.',
    area: 'Diagnostics Floor',
    image: '/images/facility-holter.png',
  },
  {
    id: 'gal-6',
    title: 'Private Recovery Suite',
    caption: 'Peaceful daylight recovery lounge overlooking courtyard greenery with round-the-clock monitoring.',
    area: 'Recovery Wing',
    image: '/images/facility-recovery.png',
  },
];

export const DOCTORS_LIST: DoctorProfile[] = [
  {
    id: 'dr-aarav-deshmukh',
    name: 'Dr. Aarav Deshmukh',
    role: 'Senior Interventional Cardiologist & Founder',
    credentials: 'MBBS, MD (Medicine), DM (Cardiology)',
    specialtyBadge: 'Interventional & Founder',
    experience: '18+ Years',
    summary: 'Radial angiography specialist known for unhurried family counselling and conservative stenting ethics.',
    bio: 'Trained at premier Indian cardiac institutes with fellowships in complex radial interventions, Dr. Aarav Deshmukh founded Aarogya Heart & Vascular Centre to bring calm, transparent, evidence-first cardiology to Prayagraj. He believes patients deserve to see and understand every image of their own heart.',
    focusAreas: [
      'Radial Coronary Angiography & Complex PCI',
      'Second Opinion Angiogram Reviews',
      'Acute Cardiac Care & Vessel Imaging',
    ],
    languages: ['English', 'Hindi', 'Marathi'],
    consultationDays: 'Mon – Sat',
    consultationHours: '9:30 AM – 2:00 PM · 5:00 PM – 7:30 PM',
    initials: 'AD',
    image: '/images/doc-aarav.png',
  },
  {
    id: 'dr-meera-nair',
    name: 'Dr. Meera Nair',
    role: 'Non-Invasive Cardiologist & Echo Specialist',
    credentials: 'MBBS, MD, DM (Cardiology)',
    specialtyBadge: 'Echo & Diagnostics',
    experience: '14+ Years',
    summary: 'Leads the 2D Echo, Strain Doppler, and Stress Echocardiography wing with gentle precision.',
    bio: 'Dr. Meera Nair specializes in structural heart imaging and early detection of subtle valve and muscle disorders. Patients appreciate her soothing presence during scans and her clear, jargon-free diagnostic summaries.',
    focusAreas: [
      '2D & Strain Echocardiography',
      'Stress Echo & Treadmill Diagnostics',
      'Valve Disease Longitudinal Tracking',
    ],
    languages: ['English', 'Hindi', 'Malayalam'],
    consultationDays: 'Mon – Sat',
    consultationHours: '9:00 AM – 4:00 PM',
    initials: 'MN',
    image: '/images/doc-meera.png',
  },
  {
    id: 'dr-rohan-kulkarni',
    name: 'Dr. Rohan Kulkarni',
    role: 'Cardiac Electrophysiologist',
    credentials: 'MBBS, MD, DM, Fellowship (EP)',
    specialtyBadge: 'Rhythm & Pacemakers',
    experience: '12+ Years',
    summary: 'Focuses on palpitations, atrial fibrillation, Holter diagnostics, and MRI-safe pacemakers.',
    bio: 'With specialized fellowship training in cardiac electrophysiology, Dr. Rohan Kulkarni helps patients overcome troubling fluttering, skipped beats, and fainting spells through accurate rhythm mapping and modern pacing care.',
    focusAreas: [
      'Pacemaker, ICD & CRT Implantation',
      'Atrial Fibrillation & Stroke Prevention',
      'Extended Holter & Syncope Evaluation',
    ],
    languages: ['English', 'Hindi', 'Marathi'],
    consultationDays: 'Mon, Wed, Fri, Sat',
    consultationHours: '10:30 AM – 5:00 PM',
    initials: 'RK',
    image: '/images/doc-rohan.png',
  },
  {
    id: 'dr-ananya-chatterjee',
    name: 'Dr. Ananya Chatterjee',
    role: "Preventive Cardiologist & Women's Heart Care",
    credentials: 'MBBS, MD (Internal Medicine), Fellowship Prev. Card.',
    specialtyBadge: 'Preventive & Women',
    experience: '11+ Years',
    summary: 'Champions holistic lipid, BP, diabetes, and women’s midlife cardiac risk prevention.',
    bio: 'Dr. Ananya Chatterjee partners with families long before emergencies arise—aligning lipid biomarkers, blood pressure trends, metabolic health, and realistic Indian dietary rhythms for sustainable heart protection.',
    focusAreas: [
      "Women's & Post-Partum Heart Health",
      'Advanced Lipid (ApoB / Lp(a)) Care',
      'Executive Preventive Heart Audits',
    ],
    languages: ['English', 'Hindi', 'Bengali'],
    consultationDays: 'Tue – Sat',
    consultationHours: '10:00 AM – 6:00 PM',
    initials: 'AC',
    image: '/images/doc-ananya.png',
  },
  {
    id: 'dr-vikramaditya-rao',
    name: 'Dr. Vikramaditya Rao',
    role: 'Cardiothoracic & Vascular Surgeon',
    credentials: 'MBBS, MS (Surgery), MCh (CTVS)',
    specialtyBadge: 'Surgical Consult',
    experience: '16+ Years',
    summary: 'Provides unbiased surgical perspective on multi-vessel bypass, valve repair, and vascular health.',
    bio: 'Collaborating closely with our interventional team, Dr. Vikramaditya Rao ensures every complex multi-vessel or valve patient receives balanced Heart Team counsel—evaluating medical, stent, and surgical paths honestly.',
    focusAreas: [
      'Heart Team CABG & Valve Evaluation',
      'Peripheral Vascular Disease Care',
      'Aortic & Thoracic Risk Surveillance',
    ],
    languages: ['English', 'Hindi', 'Telugu'],
    consultationDays: 'Tue, Thu, Sat',
    consultationHours: '11:00 AM – 4:00 PM',
    initials: 'VR',
    image: '/images/doc-vikram.png',
  },
  {
    id: 'dr-kavita-menon',
    name: 'Dr. Kavita Menon',
    role: 'Pediatric Cardiologist',
    credentials: 'MBBS, MD (Pediatrics), FNB (Ped. Cardiology)',
    specialtyBadge: 'Pediatric Heart',
    experience: '10+ Years',
    summary: 'Gentle evaluation of newborn murmurs, congenital heart checks, and fetal echocardiography.',
    bio: 'Dr. Kavita Menon brings warmth and calm reassurance to parents navigating childhood heart murmurs, congenital defects, or school-age fitness screenings, turning intimidating visits into reassuring conversations.',
    focusAreas: [
      'Pediatric & Fetal Echocardiography',
      'Childhood Murmur & Rhythm Checks',
      'Congenital Follow-up Clinics',
    ],
    languages: ['English', 'Hindi', 'Malayalam'],
    consultationDays: 'Mon, Wed, Fri',
    consultationHours: '10:00 AM – 3:30 PM',
    initials: 'KM',
    image: '/images/doc-kavita.png',
  },
  {
    id: 'dr-siddharth-verma',
    name: 'Dr. Siddharth Verma',
    role: 'Heart Failure & Transplant Specialist',
    credentials: 'MBBS, MD, DM (Cardiology)',
    specialtyBadge: 'Heart Failure',
    experience: '13+ Years',
    summary: 'Guides long-term pumping recovery, fluid balance, and guideline-directed therapy clinics.',
    bio: 'Directing the Heart Failure Management Clinic, Dr. Siddharth Verma focuses on improving daily energy, reducing hospital visits, and supporting caregivers with practical at-home tracking routines.',
    focusAreas: [
      'Guideline-Directed Heart Failure Therapy',
      'Post-Hospitalization Recovery Clinics',
      'Pulmonary Hypertension Monitoring',
    ],
    languages: ['English', 'Hindi'],
    consultationDays: 'Mon – Fri',
    consultationHours: '11:00 AM – 6:30 PM',
    initials: 'SV',
    image: '/images/doc-siddharth.png',
  },
  {
    id: 'dr-priya-subramanian',
    name: 'Dr. Priya Subramanian',
    role: 'Cardiac Rehabilitation & Lifestyle Physician',
    credentials: 'MBBS, MD (Physical Medicine), Cert. Cardiac Rehab',
    specialtyBadge: 'Rehab & Lifestyle',
    experience: '9+ Years',
    summary: 'Designs safe post-stent and post-bypass exercise, breathing, sleep, and stress recovery plans.',
    bio: 'Dr. Priya Subramanian bridges clinical recovery and everyday confidence—crafting personalized walking progressions, restorative breathwork, and heart-healthy routines tailored to Indian households.',
    focusAreas: [
      'Post-Angioplasty & Post-CABG Rehab',
      'Blood Pressure Lifestyle Coaching',
      'Stress, Sleep & Autonomic Balance',
    ],
    languages: ['English', 'Hindi', 'Tamil'],
    consultationDays: 'Mon – Sat',
    consultationHours: '9:30 AM – 4:30 PM',
    initials: 'PS',
    image: '/images/doc-priya.png',
  },
];

export const ALL_BOOKING_SERVICES: string[] = [
  'General Cardiology Consultation',
  ...SPECIALIZED_PROCEDURES.map((p) => p.title),
  ...GENERAL_TREATMENTS.map((t) => t.title),
];
