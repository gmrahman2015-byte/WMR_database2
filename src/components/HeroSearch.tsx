import React from 'react';
import { 
  Search, 
  Globe, 
  Check, 
  ArrowUpDown, 
  FileCheck2, 
  Sparkles, 
  X,
  GraduationCap,
  BadgeCheck,
  TrendingDown
} from 'lucide-react';
import { COUNTRIES_LIST } from '../data/universities';
import { DegreeLevel, FilterState } from '../types';

interface HeroSearchProps {
  filters: FilterState;
  onFilterChange: (newFilters: Partial<FilterState>) => void;
  onResetFilters: () => void;
  totalResults: number;
}

export const HeroSearch: React.FC<HeroSearchProps> = ({
  filters,
  onFilterChange,
  onResetFilters,
  totalResults,
}) => {
  const levels: { id: DegreeLevel | 'All'; label: string; icon: string }[] = [
    { id: 'All', label: 'All Levels', icon: '🎓' },
    { id: 'Bachelor', label: 'Bachelor (Undergrad)', icon: '🏛️' },
    { id: 'Masters', label: 'Masters (Postgrad)', icon: '📜' },
    { id: 'PhD', label: 'PhD (Doctorate)', icon: '🔬' },
    { id: 'Vocational', label: 'Vocational / Diploma', icon: '🛠️' },
  ];

  const handleCountryToggle = (countryName: string) => {
    if (countryName === 'All') {
      onFilterChange({ selectedCountries: [] });
      return;
    }
    const exists = filters.selectedCountries.includes(countryName);
    const updated = exists
      ? filters.selectedCountries.filter((c) => c !== countryName)
      : [...filters.selectedCountries, countryName];
    onFilterChange({ selectedCountries: updated });
  };

  const handleLevelSelect = (level: DegreeLevel | 'All') => {
    if (level === 'All') {
      onFilterChange({ selectedLevels: [] });
    } else {
      onFilterChange({ selectedLevels: [level] });
    }
  };

  return (
    <div className="bg-white border-b border-slate-200 pt-7 pb-8 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Subtitle */}
        <div className="text-center max-w-3xl mx-auto mb-7">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-2.5">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span>Fast Global Admissions & MOI Verification</span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 mb-2">
            Country-Wise <span className="text-indigo-600">University Matcher</span> & Direct Portal
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto">
            Discover verified global university options by country, academic level, lowest tuition fees, IELTS vs. MOI English waivers, and upcoming application deadlines.
          </p>
        </div>

        {/* 5-Column Quick Filter Action Panel (Professional Polish) */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 shadow-xs mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 items-end">
            
            {/* 1. Country Selection Dropdown */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500">
                1. Select Country
              </label>
              <select
                value={filters.selectedCountries[0] || 'All'}
                onChange={(e) => {
                  const val = e.target.value;
                  onFilterChange({ selectedCountries: val === 'All' ? [] : [val] });
                }}
                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs sm:text-sm font-semibold text-slate-800 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
              >
                <option value="All">🌍 All Countries ({COUNTRIES_LIST.length})</option>
                {COUNTRIES_LIST.map((c) => (
                  <option key={c.code} value={c.name}>
                    {c.flag} {c.name}
                  </option>
                ))}
              </select>
            </div>

            {/* 2. Academic Degree Level */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500">
                2. Academic Level
              </label>
              <select
                value={filters.selectedLevels[0] || 'All'}
                onChange={(e) => {
                  const val = e.target.value as DegreeLevel | 'All';
                  handleLevelSelect(val);
                }}
                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs sm:text-sm font-semibold text-slate-800 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
              >
                <option value="All">🎓 All Degrees</option>
                <option value="Bachelor">🏛️ Bachelor's Degree</option>
                <option value="Masters">📜 Master's Degree</option>
                <option value="PhD">🔬 PhD / Doctorate</option>
                <option value="Vocational">🛠️ Vocational / Diploma</option>
              </select>
            </div>

            {/* 3. Max Tuition Filter */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500">
                3. Max Tuition
              </label>
              <select
                value={
                  filters.maxTuitionUsd <= 5000
                    ? '5000'
                    : filters.maxTuitionUsd <= 15000
                    ? '15000'
                    : filters.maxTuitionUsd <= 30000
                    ? '30000'
                    : '70000'
                }
                onChange={(e) => onFilterChange({ maxTuitionUsd: Number(e.target.value) })}
                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs sm:text-sm font-semibold text-slate-800 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
              >
                <option value="70000">Any Budget (All)</option>
                <option value="5000">Free to $5,000 / yr (Low Tuition)</option>
                <option value="15000">Up to $15,000 / yr</option>
                <option value="30000">Up to $30,000 / yr</option>
              </select>
            </div>

            {/* 4. Language Requirement (MOI vs IELTS) */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase tracking-wider font-bold text-slate-500">
                4. Requirement
              </label>
              <select
                value={filters.moiOnly ? 'moi' : filters.maxIeltsScore <= 6.0 ? 'ielts6' : 'all'}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val === 'moi') {
                    onFilterChange({ moiOnly: true, maxIeltsScore: 7.5 });
                  } else if (val === 'ielts6') {
                    onFilterChange({ moiOnly: false, maxIeltsScore: 6.0 });
                  } else {
                    onFilterChange({ moiOnly: false, maxIeltsScore: 7.5 });
                  }
                }}
                className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs sm:text-sm font-semibold text-slate-800 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
              >
                <option value="all">Any Requirement</option>
                <option value="moi">MOI Accepted (No IELTS)</option>
                <option value="ielts6">IELTS 6.0 or lower</option>
              </select>
            </div>

            {/* 5. Reset / Matches Indicator Button */}
            <button
              onClick={onResetFilters}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-3 rounded-lg text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-xs transition active:scale-[0.98]"
            >
              <span>Reset & Find ({totalResults})</span>
            </button>

          </div>
        </div>

        {/* Step 1: Search Box Bar */}
        <div className="max-w-4xl mx-auto mb-5">
          <div className="relative flex items-center shadow-xs rounded-xl bg-white border border-slate-200 p-1 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500/20 transition">
            <div className="pl-3.5 pr-2 text-slate-400">
              <Search className="w-4 h-4 text-slate-400" />
            </div>
            <input
              id="main-search-input"
              type="text"
              value={filters.searchQuery}
              onChange={(e) => onFilterChange({ searchQuery: e.target.value })}
              placeholder="Search university name, city, or discipline (e.g. Computer Science, Munich, Oxford, Business)..."
              className="w-full bg-transparent border-none text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none py-2"
            />
            {filters.searchQuery && (
              <button
                onClick={() => onFilterChange({ searchQuery: '' })}
                className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg transition"
                title="Clear Search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <div className="hidden sm:flex items-center pr-3 border-l border-slate-200 ml-2 pl-3 text-xs text-slate-500 whitespace-nowrap">
              <span className="font-bold text-indigo-600 mr-1">{totalResults}</span> matches
            </div>
          </div>
        </div>

        {/* Step 2: Country-Wise Selection Bar (Horizontal Scroll) */}
        <div className="mb-5">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-1.5 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              <Globe className="w-3.5 h-3.5 text-indigo-600" />
              <span>Country-Wise Selector</span>
            </div>
            {filters.selectedCountries.length > 0 && (
              <button
                onClick={() => onFilterChange({ selectedCountries: [] })}
                className="text-xs text-indigo-600 hover:text-indigo-700 font-bold"
              >
                Clear Countries ({filters.selectedCountries.length})
              </button>
            )}
          </div>
          
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 scrollbar-thin">
            <button
              id="country-all-pill"
              onClick={() => handleCountryToggle('All')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition flex items-center space-x-1.5 border ${
                filters.selectedCountries.length === 0
                  ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <span>🌍 All Countries</span>
            </button>

            {COUNTRIES_LIST.map((c) => {
              const isSelected = filters.selectedCountries.includes(c.name);
              return (
                <button
                  key={c.code}
                  id={`country-pill-${c.code.toLowerCase()}`}
                  onClick={() => handleCountryToggle(c.name)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition flex items-center space-x-1.5 border ${
                    isSelected
                      ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="text-sm">{c.flag}</span>
                  <span>{c.name}</span>
                  {isSelected && <Check className="w-3 h-3 text-white stroke-[3]" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 3: Quick Filter Chips (MOI, Tuition, Scholarships, Sort) */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-3 border-t border-slate-200">
          
          {/* Quick Route Switches */}
          <div className="flex flex-wrap items-center gap-2">
            
            {/* MOI Accepted Quick Filter */}
            <button
              id="filter-moi-toggle"
              onClick={() => onFilterChange({ moiOnly: !filters.moiOnly })}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center space-x-1.5 border ${
                filters.moiOnly
                  ? 'bg-amber-100 border-amber-300 text-amber-900 ring-1 ring-amber-400'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <FileCheck2 className={`w-3.5 h-3.5 ${filters.moiOnly ? 'text-amber-700' : 'text-slate-400'}`} />
              <span>MOI Accepted Only</span>
              {filters.moiOnly && <BadgeCheck className="w-3.5 h-3.5 text-amber-700 fill-amber-300" />}
            </button>

            {/* Zero/Low Tuition Quick Filter */}
            <button
              id="filter-low-tuition"
              onClick={() => {
                if (filters.maxTuitionUsd === 5000) {
                  onFilterChange({ maxTuitionUsd: 70000 });
                } else {
                  onFilterChange({ maxTuitionUsd: 5000 });
                }
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center space-x-1.5 border ${
                filters.maxTuitionUsd <= 5000
                  ? 'bg-emerald-100 border-emerald-300 text-emerald-900 ring-1 ring-emerald-400'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <TrendingDown className="w-3.5 h-3.5 text-emerald-600" />
              <span>Low Tuition (≤ $5,000/yr)</span>
            </button>

            {/* Scholarship Only Toggle */}
            <button
              id="filter-scholarship-toggle"
              onClick={() => onFilterChange({ scholarshipOnly: !filters.scholarshipOnly })}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center space-x-1.5 border ${
                filters.scholarshipOnly
                  ? 'bg-indigo-100 border-indigo-300 text-indigo-900 ring-1 ring-indigo-400'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span>Scholarships Available</span>
            </button>
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center space-x-2">
            <span className="text-xs text-slate-500 flex items-center font-medium">
              <ArrowUpDown className="w-3.5 h-3.5 mr-1 text-slate-400" />
              Sort:
            </span>
            <select
              id="sort-by-selector"
              value={filters.sortBy}
              onChange={(e) => onFilterChange({ sortBy: e.target.value as any })}
              className="bg-white border border-slate-200 text-slate-700 text-xs font-semibold rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
            >
              <option value="tuition-asc">Tuition: Low to High</option>
              <option value="tuition-desc">Tuition: High to Low</option>
              <option value="ranking">World Ranking</option>
              <option value="deadline">Upcoming Deadline</option>
              <option value="name">University Name (A-Z)</option>
            </select>
          </div>

        </div>

      </div>
    </div>
  );
};
