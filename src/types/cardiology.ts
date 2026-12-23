export type ReviewCategory = 'All' | 'Diagnostics' | 'Angioplasty' | 'Preventive Care';

export type GeneralServiceCategory =
  | 'All'
  | 'Prevention & Risk'
  | 'Diagnostics & Monitoring'
  | 'Chronic & Recovery';

export type ProcedureGroup =
  | 'Diagnostics & Prevention'
  | 'Interventional Procedures'
  | 'Rhythm & Chronic Care';

export interface PatientReview {
  id: string;
  name: string;
  location: string;
  rating: number;
  date: string;
  category: Exclude<ReviewCategory, 'All'>;
  treatment: string;
  quote: string;
  verified: boolean;
}

export interface VideoTestimonial {
  id: string;
  patientName: string;
  title: string;
  duration: string;
  category: Exclude<ReviewCategory, 'All'>;
  summary: string;
  quote: string;
  thumbnail: string;
}

export interface CardiacProcedure {
  id: string;
  number: string;
  title: string;
  tag: string;
  group: ProcedureGroup;
  shortDescription: string;
  fullDescription: string;
  duration: string;
  preparation: string;
  recovery: string;
  idealFor: string[];
  iconName:
    | 'scan-heart'
    | 'activity'
    | 'cpu'
    | 'waves'
    | 'heart-pulse'
    | 'zap'
    | 'shield-plus'
    | 'stethoscope';
}

export interface GeneralTreatment {
  id: string;
  title: string;
  category: Exclude<GeneralServiceCategory, 'All'>;
  description: string;
  typicalVisit: string;
  highlights: string[];
}

export interface ComparisonTier {
  id: string;
  title: string;
  subtitle: string;
  purpose: string;
  duration: string;
  considerWhen: string;
  included: string[];
  recommended?: boolean;
  ctaLabel: string;
  bookingService: string;
}

export interface MilestoneStat {
  id: string;
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
}

export interface FacilitySlide {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  specs: string[];
}

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  area: string;
  image: string;
}

export interface DoctorProfile {
  id: string;
  name: string;
  role: string;
  credentials: string;
  specialtyBadge: string;
  experience: string;
  summary: string;
  bio: string;
  focusAreas: string[];
  languages: string[];
  consultationDays: string;
  consultationHours: string;
  initials: string;
  image?: string;
}

export interface IntentShortcut {
  id: string;
  title: string;
  subtitle: string;
  actionLabel: string;
  targetId: string;
  iconName: 'alert-circle' | 'heart-handshake' | 'activity' | 'file-search';
  preselectService?: string;
}
