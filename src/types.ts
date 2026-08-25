export type DegreeLevel = 'Bachelor' | 'Masters' | 'PhD' | 'Vocational';

export type LanguageRoute = 'IELTS' | 'MOI' | 'TOEFL' | 'PTE' | 'DUOLINGO' | 'Waiver';

export type IntakeSeason = 'Fall 2026' | 'Winter 2026' | 'Spring 2027' | 'Summer 2027' | 'Summer 2026' | 'Rolling';

export interface ProgramInfo {
  name: string;
  level: DegreeLevel;
  duration: string;
  field: string;
  tuitionUsdPerYear: number;
  tuitionLocalCurrency: string;
  ieltsRequired: number;
  moiAccepted: boolean;
  moiNotes?: string;
  nextSession: IntakeSeason;
  applicationDeadline: string; // ISO date string or human date e.g. "2026-10-15"
  admissionUrl: string;
}

export interface University {
  id: string;
  name: string;
  country: string;
  city: string;
  countryCode: string; // e.g. "US", "GB", "DE", "CA", "AU", "ES"
  flagEmoji: string;
  worldRanking?: number;
  institutionType: 'Public' | 'Private';
  campusType: string;
  description: string;
  image: string;
  levelsOffered: DegreeLevel[];
  minTuitionUsdPerYear: number;
  maxTuitionUsdPerYear: number;
  tuitionCurrency: string;
  tuitionLocalRange: string;
  // English Proficiency
  minIeltsScore: number;
  moiAccepted: boolean; // Medium of Instruction Letter accepted
  moiConditions: string;
  duolingoAccepted: boolean;
  minDuolingoScore?: number;
  toeflMinScore?: number;
  // Intakes & Deadlines
  availableSessions: IntakeSeason[];
  nextSession: IntakeSeason;
  nextDeadline: string; // e.g., "2026-10-31"
  deadlineFormatted: string;
  // Links
  admissionUrl: string;
  internationalPortalUrl: string;
  // Extra Details
  averageLivingCostUsdPerYear: number;
  acceptanceRate: number; // percentage e.g. 35
  scholarshipsAvailable: boolean;
  scholarshipDetails: string;
  popularFields: string[];
  programs: ProgramInfo[];
  applicationFeeUsd: number;
  highlightBadge?: string;
}

export interface FilterState {
  searchQuery: string;
  selectedCountries: string[];
  selectedLevels: DegreeLevel[];
  maxTuitionUsd: number;
  minTuitionUsd: number;
  moiOnly: boolean;
  maxIeltsScore: number; // e.g., if user has 6.0, filter universities accepting <= 6.0 or MOI
  selectedSessions: IntakeSeason[];
  selectedFields: string[];
  scholarshipOnly: boolean;
  institutionType: 'All' | 'Public' | 'Private';
  sortBy: 'tuition-asc' | 'tuition-desc' | 'ranking' | 'deadline' | 'name';
}

export interface StudentProfile {
  targetCountry: string[];
  degreeLevel: DegreeLevel;
  maxAnnualBudgetUsd: number;
  hasIelts: boolean;
  ieltsBand: number;
  hasMoiLetter: boolean;
  previousDegreeEnglish: boolean;
  targetIntake: IntakeSeason | 'Any';
  fieldOfInterest: string;
  gpa: number; // on 4.0 scale or percentage
}

export interface ApplicationTrackerItem {
  universityId: string;
  universityName: string;
  country: string;
  level: DegreeLevel;
  status: 'Shortlisted' | 'Preparing Documents' | 'Applied' | 'Interview/Review' | 'Offer Received' | 'Visa Approved';
  notes: string;
  deadline: string;
  admissionUrl: string;
  addedAt: string;
}

export interface MatchResult {
  university: University;
  matchScore: number; // 0 - 100
  reasons: string[];
  warnings: string[];
}
