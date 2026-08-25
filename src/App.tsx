import React, { useState, useMemo, useEffect } from 'react';
import { 
  Filter, 
  SlidersHorizontal, 
  Sparkles, 
  Layers, 
  Bookmark, 
  Globe, 
  GraduationCap, 
  BookOpenCheck, 
  Compass, 
  RotateCcw,
  ArrowUpDown,
  ExternalLink,
  ChevronDown,
  CheckCircle2,
  TrendingDown
} from 'lucide-react';
import { UNIVERSITIES_DATABASE, COUNTRIES_LIST } from './data/universities';
import { University, FilterState, DegreeLevel, IntakeSeason, MatchResult, ApplicationTrackerItem } from './types';
import { SupportedCurrency, formatTuition } from './utils/currency';

// Component imports
import { Navbar } from './components/Navbar';
import { HeroSearch } from './components/HeroSearch';
import { FilterSidebar } from './components/FilterSidebar';
import { UniversityCard } from './components/UniversityCard';
import { UniversityDetailModal } from './components/UniversityDetailModal';
import { ProfileMatchModal } from './components/ProfileMatchModal';
import { ComparisonDrawer } from './components/ComparisonDrawer';
import { ShortlistDrawer } from './components/ShortlistDrawer';
import { AiAdvisorModal } from './components/AiAdvisorModal';
import { MoiGuideModal } from './components/MoiGuideModal';

const initialFilterState: FilterState = {
  selectedCountries: [],
  selectedLevels: [],
  maxTuitionUsd: 70000,
  minTuitionUsd: 0,
  moiOnly: false,
  maxIeltsScore: 7.5,
  selectedSessions: [],
  selectedFields: [],
  scholarshipOnly: false,
  institutionType: 'All',
  searchQuery: '',
  sortBy: 'tuition-asc',
};

export function App() {
  // Filters State
  const [filters, setFilters] = useState<FilterState>(initialFilterState);
  const [currentCurrency, setCurrentCurrency] = useState<SupportedCurrency>('USD');

  // Interactive Drawers and Modals State
  const [selectedUniForDetails, setSelectedUniForDetails] = useState<University | null>(null);
  const [selectedUniForAi, setSelectedUniForAi] = useState<University | null>(null);
  const [isMatchWizardOpen, setIsMatchWizardOpen] = useState(false);
  const [isMoiGuideOpen, setIsMoiGuideOpen] = useState(false);
  const [isAiAdvisorOpen, setIsAiAdvisorOpen] = useState(false);
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);
  const [isShortlistOpen, setIsShortlistOpen] = useState(false);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Local Storage Persistence for Comparison & Shortlist
  const [comparedUniversities, setComparedUniversities] = useState<University[]>(() => {
    try {
      const saved = localStorage.getItem('university_matcher_compared');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [shortlist, setShortlist] = useState<ApplicationTrackerItem[]>(() => {
    try {
      const saved = localStorage.getItem('university_matcher_shortlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [matchScoreMap, setMatchScoreMap] = useState<Record<string, number>>({});

  useEffect(() => {
    try {
      localStorage.setItem('university_matcher_compared', JSON.stringify(comparedUniversities));
    } catch (e) {
      console.error(e);
    }
  }, [comparedUniversities]);

  useEffect(() => {
    try {
      localStorage.setItem('university_matcher_shortlist', JSON.stringify(shortlist));
    } catch (e) {
      console.error(e);
    }
  }, [shortlist]);

  // Filter Updates
  const handleFilterChange = (newFilters: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const handleResetFilters = () => {
    setFilters(initialFilterState);
    setMatchScoreMap({});
  };

  // Compare Actions
  const handleToggleCompare = (uni: University) => {
    setComparedUniversities((prev) => {
      const exists = prev.some((u) => u.id === uni.id);
      if (exists) {
        return prev.filter((u) => u.id !== uni.id);
      }
      if (prev.length >= 4) {
        alert('You can compare up to 4 universities simultaneously.');
        return prev;
      }
      return [...prev, uni];
    });
  };

  const handleRemoveCompared = (id: string) => {
    setComparedUniversities((prev) => prev.filter((u) => u.id !== id));
  };

  const handleClearCompared = () => {
    setComparedUniversities([]);
  };

  // Shortlist Actions
  const handleToggleShortlist = (uni: University) => {
    setShortlist((prev) => {
      const exists = prev.some((item) => item.universityId === uni.id);
      if (exists) {
        return prev.filter((item) => item.universityId !== uni.id);
      }
      const newItem: ApplicationTrackerItem = {
        universityId: uni.id,
        universityName: uni.name,
        country: uni.country,
        level: uni.levelsOffered[0] || 'Masters',
        status: 'Shortlisted',
        deadline: uni.deadlineFormatted,
        notes: '',
        admissionUrl: uni.admissionUrl,
        addedAt: new Date().toISOString(),
      };
      return [...prev, newItem];
    });
  };

  const handleUpdateShortlistStatus = (universityId: string, newStatus: ApplicationTrackerItem['status']) => {
    setShortlist((prev) =>
      prev.map((item) => (item.universityId === universityId ? { ...item, status: newStatus } : item))
    );
  };

  const handleUpdateShortlistNotes = (universityId: string, notes: string) => {
    setShortlist((prev) =>
      prev.map((item) => (item.universityId === universityId ? { ...item, notes } : item))
    );
  };

  const handleRemoveShortlistItem = (universityId: string) => {
    setShortlist((prev) => prev.filter((item) => item.universityId !== universityId));
  };

  const handleClearShortlist = () => {
    setShortlist([]);
  };

  // Profile Match Wizard Results
  const handleApplyWizardMatches = (results: MatchResult[]) => {
    const scoreMap: Record<string, number> = {};
    results.forEach((r) => {
      scoreMap[r.university.id] = r.matchScore;
    });
    setMatchScoreMap(scoreMap);
  };

  // AI Advisor Opener with Context
  const handleOpenAiWithContext = (uni: University) => {
    setSelectedUniForAi(uni);
    setIsAiAdvisorOpen(true);
  };

  // Filter & Search & Sort Pipeline
  const filteredUniversities = useMemo(() => {
    return UNIVERSITIES_DATABASE.filter((uni) => {
      // 1. Country Filter
      if (filters.selectedCountries.length > 0) {
        if (!filters.selectedCountries.includes(uni.country)) {
          return false;
        }
      }

      // 2. Degree Level Filter
      if (filters.selectedLevels.length > 0) {
        const hasLevel = filters.selectedLevels.some((lvl) => uni.levelsOffered.includes(lvl));
        if (!hasLevel) return false;
      }

      // 3. Max Tuition Filter
      if (filters.maxTuitionUsd < 70000) {
        if (uni.minTuitionUsdPerYear > filters.maxTuitionUsd) {
          return false;
        }
      }

      // 4. MOI Acceptance Filter
      if (filters.moiOnly) {
        if (!uni.moiAccepted) return false;
      }

      // 5. Max IELTS Band
      if (filters.maxIeltsScore < 7.5) {
        if (uni.minIeltsScore > filters.maxIeltsScore) {
          return false;
        }
      }

      // 6. Next Available Session
      if (filters.selectedSessions.length > 0) {
        const hasSession = filters.selectedSessions.some((s) => uni.availableSessions.includes(s));
        if (!hasSession) return false;
      }

      // 7. Field of Study
      if (filters.selectedFields.length > 0) {
        const hasField = filters.selectedFields.some((f) =>
          uni.popularFields.some((pf) => pf.toLowerCase().includes(f.toLowerCase()))
        );
        if (!hasField) return false;
      }

      // 8. Scholarship Only
      if (filters.scholarshipOnly) {
        if (!uni.scholarshipsAvailable) return false;
      }

      // 9. Institution Type
      if (filters.institutionType !== 'All') {
        if (uni.institutionType !== filters.institutionType) return false;
      }

      // 10. Search Query
      if (filters.searchQuery.trim()) {
        const q = filters.searchQuery.toLowerCase();
        const matchesName = uni.name.toLowerCase().includes(q);
        const matchesCity = uni.city.toLowerCase().includes(q);
        const matchesCountry = uni.country.toLowerCase().includes(q);
        const matchesFields = uni.popularFields.some((f) => f.toLowerCase().includes(q));
        const matchesPrograms = uni.programs.some((p) => p.name.toLowerCase().includes(q));
        if (!matchesName && !matchesCity && !matchesCountry && !matchesFields && !matchesPrograms) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      // If match wizard was used, sort by match score first if equal
      if (Object.keys(matchScoreMap).length > 0) {
        const scoreA = matchScoreMap[a.id] || 0;
        const scoreB = matchScoreMap[b.id] || 0;
        if (scoreA !== scoreB) {
          return scoreB - scoreA;
        }
      }

      if (filters.sortBy === 'tuition-asc') {
        return a.minTuitionUsdPerYear - b.minTuitionUsdPerYear;
      }
      if (filters.sortBy === 'tuition-desc') {
        return b.minTuitionUsdPerYear - a.minTuitionUsdPerYear;
      }
      if (filters.sortBy === 'ranking') {
        return (a.worldRanking || 999) - (b.worldRanking || 999);
      }
      if (filters.sortBy === 'deadline') {
        return new Date(a.nextDeadline).getTime() - new Date(b.nextDeadline).getTime();
      }
      if (filters.sortBy === 'name') {
        return a.name.localeCompare(b.name);
      }
      return 0;
    });
  }, [filters, matchScoreMap]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-indigo-600 selection:text-white">
      
      {/* 1. Main Navigation Bar */}
      <Navbar
        currentCurrency={currentCurrency}
        onCurrencyChange={setCurrentCurrency}
        onOpenMatchWizard={() => setIsMatchWizardOpen(true)}
        onOpenMoiGuide={() => setIsMoiGuideOpen(true)}
        onOpenAiAdvisor={() => {
          setSelectedUniForAi(null);
          setIsAiAdvisorOpen(true);
        }}
        onOpenComparison={() => setIsComparisonOpen(true)}
        onOpenShortlist={() => setIsShortlistOpen(true)}
        comparisonCount={comparedUniversities.length}
        shortlistCount={shortlist.length}
        totalUniversities={UNIVERSITIES_DATABASE.length}
        countriesCount={COUNTRIES_LIST.length}
      />

      {/* 2. Hero Search & Country-Wise Flow Bar */}
      <HeroSearch
        filters={filters}
        onFilterChange={handleFilterChange}
        onResetFilters={handleResetFilters}
        totalResults={filteredUniversities.length}
      />

      {/* 3. Main Workspace Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1">
        
        {/* Mobile Filter Trigger Bar */}
        <div className="lg:hidden flex items-center justify-between mb-4 p-3 bg-white rounded-xl border border-slate-200 shadow-xs">
          <button
            onClick={() => setIsMobileFilterOpen(true)}
            className="inline-flex items-center space-x-2 text-xs font-bold text-indigo-600"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Refine Filters & Budget</span>
          </button>
          <span className="text-xs text-slate-500 font-semibold">
            {filteredUniversities.length} Matches Found
          </span>
        </div>

        {/* Layout: Sidebar + University Cards Grid */}
        <div className="flex gap-7 items-start">
          
          {/* Desktop Filter Sidebar */}
          <FilterSidebar
            filters={filters}
            onFilterChange={handleFilterChange}
            onResetFilters={handleResetFilters}
            currentCurrency={currentCurrency}
            isOpenMobile={isMobileFilterOpen}
            onCloseMobile={() => setIsMobileFilterOpen(false)}
            onOpenMoiGuide={() => setIsMoiGuideOpen(true)}
          />

          {/* Results Main Section */}
          <div className="flex-1 min-w-0">
            
            {/* Active Filters Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-3 border-b border-slate-200">
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="font-bold text-slate-800 mr-1">
                  Showing {filteredUniversities.length} of {UNIVERSITIES_DATABASE.length} Universities
                </span>
                
                {filters.selectedCountries.length > 0 && (
                  <span className="px-2.5 py-0.5 rounded-md bg-indigo-50 text-indigo-800 border border-indigo-100 font-semibold flex items-center space-x-1">
                    <span>{filters.selectedCountries.join(', ')}</span>
                  </span>
                )}

                {filters.selectedLevels.length > 0 && (
                  <span className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-800 border border-slate-200 font-semibold">
                    {filters.selectedLevels.join(', ')}
                  </span>
                )}

                {filters.moiOnly && (
                  <span className="px-2.5 py-0.5 rounded-md bg-amber-50 text-amber-900 border border-amber-200 font-bold">
                    ✓ MOI Accepted Only
                  </span>
                )}

                {filters.maxTuitionUsd < 70000 && (
                  <span className="px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-900 border border-emerald-200 font-bold">
                    Tuition ≤ {formatTuition(filters.maxTuitionUsd, currentCurrency)}
                  </span>
                )}
              </div>

              {/* Reset shortcut if filters active */}
              {(filters.selectedCountries.length > 0 ||
                filters.selectedLevels.length > 0 ||
                filters.moiOnly ||
                filters.maxTuitionUsd < 70000 ||
                filters.searchQuery) && (
                <button
                  onClick={handleResetFilters}
                  className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center space-x-1"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Clear All</span>
                </button>
              )}
            </div>

            {/* University Cards Grid */}
            {filteredUniversities.length === 0 ? (
              <div className="bg-white rounded-xl border border-slate-200 p-12 text-center space-y-4 shadow-xs">
                <div className="w-14 h-14 rounded-xl bg-indigo-50 flex items-center justify-center mx-auto text-indigo-600">
                  <Globe className="w-7 h-7" />
                </div>
                <h3 className="text-base font-bold text-slate-900">
                  No Universities Match Your Exact Filters
                </h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Try adjusting your country selection, raising the tuition limit, or switching from MOI-only to explore more global opportunities.
                </p>
                <div className="pt-1">
                  <button
                    onClick={handleResetFilters}
                    className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition"
                  >
                    Reset All Filters
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-5">
                {filteredUniversities.map((uni) => (
                  <UniversityCard
                    key={uni.id}
                    university={uni}
                    currentCurrency={currentCurrency}
                    onOpenDetails={(u) => setSelectedUniForDetails(u)}
                    isCompared={comparedUniversities.some((c) => c.id === uni.id)}
                    onToggleCompare={handleToggleCompare}
                    isShortlisted={shortlist.some((s) => s.universityId === uni.id)}
                    onToggleShortlist={handleToggleShortlist}
                    matchScore={matchScoreMap[uni.id]}
                  />
                ))}
              </div>
            )}

          </div>

        </div>

      </main>

      {/* 4. Footer */}
      <footer className="mt-12 bg-white border-t border-slate-200 text-slate-500 text-xs py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-2 text-slate-800 font-bold">
            <div className="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center text-white">
              <GraduationCap className="w-3.5 h-3.5" />
            </div>
            <span>EduMatch Global</span>
            <span className="text-slate-400 font-normal">| Official Direct Admissions</span>
          </div>
          <div className="flex items-center space-x-4 text-xs font-medium text-slate-600">
            <button onClick={() => setIsMoiGuideOpen(true)} className="hover:text-indigo-600 transition">
              MOI Acceptance Rules
            </button>
            <button onClick={() => setIsMatchWizardOpen(true)} className="hover:text-indigo-600 transition">
              Profile Wizard
            </button>
            <button onClick={() => setIsAiAdvisorOpen(true)} className="hover:text-indigo-600 transition">
              AI Counselor
            </button>
          </div>
          <p className="text-[10px] text-slate-400 font-medium">
            Showing {filteredUniversities.length} matches • Updated for 2026-2027 Intakes
          </p>
        </div>
      </footer>

      {/* 5. Modals & Drawers */}
      
      {/* University Detail Modal */}
      <UniversityDetailModal
        university={selectedUniForDetails}
        onClose={() => setSelectedUniForDetails(null)}
        currentCurrency={currentCurrency}
        isShortlisted={selectedUniForDetails ? shortlist.some((s) => s.universityId === selectedUniForDetails.id) : false}
        onToggleShortlist={handleToggleShortlist}
        onOpenAiAdvisorWithContext={handleOpenAiWithContext}
        isCompared={selectedUniForDetails ? comparedUniversities.some((c) => c.id === selectedUniForDetails.id) : false}
        onToggleCompare={handleToggleCompare}
      />

      {/* Profile Match Wizard */}
      <ProfileMatchModal
        isOpen={isMatchWizardOpen}
        onClose={() => setIsMatchWizardOpen(false)}
        universities={UNIVERSITIES_DATABASE}
        onApplyMatches={handleApplyWizardMatches}
      />

      {/* Side-by-Side Comparison Modal */}
      <ComparisonDrawer
        isOpen={isComparisonOpen}
        onClose={() => setIsComparisonOpen(false)}
        comparedUniversities={comparedUniversities}
        onRemoveUniversity={handleRemoveCompared}
        onClearAll={handleClearCompared}
        currentCurrency={currentCurrency}
        onOpenDetails={(u) => setSelectedUniForDetails(u)}
      />

      {/* Shortlist & Application Tracker */}
      <ShortlistDrawer
        isOpen={isShortlistOpen}
        onClose={() => setIsShortlistOpen(false)}
        shortlist={shortlist}
        onUpdateStatus={handleUpdateShortlistStatus}
        onUpdateNotes={handleUpdateShortlistNotes}
        onRemoveItem={handleRemoveShortlistItem}
        onClearShortlist={handleClearShortlist}
      />

      {/* AI Admission Advisor */}
      <AiAdvisorModal
        isOpen={isAiAdvisorOpen}
        onClose={() => setIsAiAdvisorOpen(false)}
        targetUniversity={selectedUniForAi}
      />

      {/* Medium of Instruction (MOI) Guide */}
      <MoiGuideModal
        isOpen={isMoiGuideOpen}
        onClose={() => setIsMoiGuideOpen(false)}
      />

    </div>
  );
}

export default App;
