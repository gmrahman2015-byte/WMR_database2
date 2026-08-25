import { University, DegreeLevel, IntakeSeason } from '../types';
import { CANADA_UNIVERSITIES } from './countries/canada';
import { SPAIN_UNIVERSITIES } from './countries/spain';
import { GERMANY_UNIVERSITIES } from './countries/germany';
import { UK_UNIVERSITIES } from './countries/uk';
import { USA_UNIVERSITIES } from './countries/usa';
import { AUSTRALIA_UNIVERSITIES } from './countries/australia';
import { EUROPE_UNIVERSITIES } from './countries/europe';
import { ASIA_NZ_UNIVERSITIES } from './countries/asia_nz';

export const UNIVERSITIES_DATABASE: University[] = [
  ...CANADA_UNIVERSITIES,
  ...SPAIN_UNIVERSITIES,
  ...GERMANY_UNIVERSITIES,
  ...UK_UNIVERSITIES,
  ...USA_UNIVERSITIES,
  ...AUSTRALIA_UNIVERSITIES,
  ...EUROPE_UNIVERSITIES,
  ...ASIA_NZ_UNIVERSITIES,
];

export const COUNTRIES_LIST = [
  { name: 'Canada', flag: '🇨🇦', code: 'CA', count: CANADA_UNIVERSITIES.length },
  { name: 'Spain', flag: '🇪🇸', code: 'ES', count: SPAIN_UNIVERSITIES.length },
  { name: 'Germany', flag: '🇩🇪', code: 'DE', count: GERMANY_UNIVERSITIES.length },
  { name: 'United Kingdom', flag: '🇬🇧', code: 'GB', count: UK_UNIVERSITIES.length },
  { name: 'United States', flag: '🇺🇸', code: 'US', count: USA_UNIVERSITIES.length },
  { name: 'Australia', flag: '🇦🇺', code: 'AU', count: AUSTRALIA_UNIVERSITIES.length },
  { name: 'Ireland', flag: '🇮🇪', code: 'IE', count: EUROPE_UNIVERSITIES.filter(u => u.country === 'Ireland').length },
  { name: 'Netherlands', flag: '🇳🇱', code: 'NL', count: EUROPE_UNIVERSITIES.filter(u => u.country === 'Netherlands').length },
  { name: 'France', flag: '🇫🇷', code: 'FR', count: EUROPE_UNIVERSITIES.filter(u => u.country === 'France').length },
  { name: 'Italy', flag: '🇮🇹', code: 'IT', count: EUROPE_UNIVERSITIES.filter(u => u.country === 'Italy').length },
  { name: 'Sweden', flag: '🇸🇪', code: 'SE', count: EUROPE_UNIVERSITIES.filter(u => u.country === 'Sweden').length },
  { name: 'Finland', flag: '🇫🇮', code: 'FI', count: EUROPE_UNIVERSITIES.filter(u => u.country === 'Finland').length },
  { name: 'Poland', flag: '🇵🇱', code: 'PL', count: EUROPE_UNIVERSITIES.filter(u => u.country === 'Poland').length },
  { name: 'Hungary', flag: '🇭🇺', code: 'HU', count: EUROPE_UNIVERSITIES.filter(u => u.country === 'Hungary').length },
  { name: 'Belgium', flag: '🇧🇪', code: 'BE', count: EUROPE_UNIVERSITIES.filter(u => u.country === 'Belgium').length },
  { name: 'Denmark', flag: '🇩🇰', code: 'DK', count: EUROPE_UNIVERSITIES.filter(u => u.country === 'Denmark').length },
  { name: 'Austria', flag: '🇦🇹', code: 'AT', count: EUROPE_UNIVERSITIES.filter(u => u.country === 'Austria').length },
  { name: 'Czech Republic', flag: '🇨🇿', code: 'CZ', count: EUROPE_UNIVERSITIES.filter(u => u.country === 'Czech Republic').length },
  { name: 'Hong Kong', flag: '🇭🇰', code: 'HK', count: ASIA_NZ_UNIVERSITIES.filter(u => u.country === 'Hong Kong').length },
  { name: 'Malaysia', flag: '🇲🇾', code: 'MY', count: ASIA_NZ_UNIVERSITIES.filter(u => u.country === 'Malaysia').length },
  { name: 'Singapore', flag: '🇸🇬', code: 'SG', count: ASIA_NZ_UNIVERSITIES.filter(u => u.country === 'Singapore').length },
  { name: 'New Zealand', flag: '🇳🇿', code: 'NZ', count: ASIA_NZ_UNIVERSITIES.filter(u => u.country === 'New Zealand').length },
  { name: 'South Korea', flag: '🇰🇷', code: 'KR', count: ASIA_NZ_UNIVERSITIES.filter(u => u.country === 'South Korea').length },
  { name: 'United Arab Emirates', flag: '🇦🇪', code: 'AE', count: ASIA_NZ_UNIVERSITIES.filter(u => u.country === 'United Arab Emirates').length },
];

export const DEGREE_LEVELS: { id: DegreeLevel; label: string; description: string }[] = [
  { id: 'Bachelor', label: 'Bachelor’s Degree', description: 'Undergraduate study (3-4 years)' },
  { id: 'Masters', label: 'Master’s Degree', description: 'Postgraduate study (1-2 years)' },
  { id: 'PhD', label: 'Doctorate (PhD)', description: 'Advanced research (3-5 years)' },
  { id: 'Vocational', label: 'Vocational / PG Diploma', description: 'Hands-on Diplomas & Certificates (1-2 years)' },
];

export const FIELDS_LIST = [
  'Computer Science & IT',
  'Data Science & AI',
  'Engineering (Mechanical/Civil/Electrical)',
  'Business & Management',
  'Health & Medical Sciences',
  'Biological & Life Sciences',
  'Finance & Accounting',
  'Law & Public Policy',
  'Art, Design & Architecture',
  'Hospitality & Tourism',
  'Humanities & Social Sciences',
];

export const INTAKE_SESSIONS: IntakeSeason[] = [
  'Fall 2026',
  'Winter 2026',
  'Spring 2027',
  'Summer 2027',
  'Rolling',
];
