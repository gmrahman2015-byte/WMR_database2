import React from 'react';
import { 
  GraduationCap, 
  Compass, 
  Sparkles, 
  Layers, 
  Bookmark, 
  BookOpenCheck,
  Search,
  Globe2,
  DollarSign
} from 'lucide-react';
import { SupportedCurrency, CURRENCY_RATES } from '../utils/currency';

interface NavbarProps {
  currentCurrency: SupportedCurrency;
  onCurrencyChange: (c: SupportedCurrency) => void;
  onOpenMatchWizard: () => void;
  onOpenMoiGuide: () => void;
  onOpenAiAdvisor: () => void;
  onOpenComparison: () => void;
  onOpenShortlist: () => void;
  comparisonCount: number;
  shortlistCount: number;
  totalUniversities: number;
  countriesCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentCurrency,
  onCurrencyChange,
  onOpenMatchWizard,
  onOpenMoiGuide,
  onOpenAiAdvisor,
  onOpenComparison,
  onOpenShortlist,
  comparisonCount,
  shortlistCount,
  totalUniversities,
  countriesCount,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 text-slate-800 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-xs">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-lg sm:text-xl tracking-tight text-slate-900">
                  EduMatch <span className="text-indigo-600">Global</span>
                </span>
                <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-100">
                  Admissions Portal
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block font-medium">
                {countriesCount} Countries • {totalUniversities}+ Universities • Official Direct Links
              </p>
            </div>
          </div>

          {/* Nav Actions */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* Currency Selector */}
            <div className="relative flex items-center">
              <select
                id="currency-selector"
                value={currentCurrency}
                onChange={(e) => onCurrencyChange(e.target.value as SupportedCurrency)}
                className="bg-slate-50 border border-slate-200 hover:border-slate-300 text-slate-700 text-xs font-semibold rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer transition"
                title="Display Currency"
              >
                {Object.keys(CURRENCY_RATES).map((curr) => (
                  <option key={curr} value={curr} className="bg-white text-slate-800">
                    {curr} ({CURRENCY_RATES[curr as SupportedCurrency].symbol})
                  </option>
                ))}
              </select>
            </div>

            {/* MOI Guide Button */}
            <button
              id="moi-guide-btn"
              onClick={onOpenMoiGuide}
              className="hidden lg:inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 transition shadow-xs"
              title="Learn about Medium of Instruction (MOI) Certificate & acceptance rules"
            >
              <BookOpenCheck className="w-4 h-4 text-amber-600" />
              <span>MOI Guide</span>
            </button>

            {/* Smart Match Wizard */}
            <button
              id="match-wizard-btn"
              onClick={onOpenMatchWizard}
              className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs transition transform active:scale-95"
            >
              <Compass className="w-4 h-4 text-indigo-100" />
              <span className="hidden sm:inline">Profile Matcher</span>
              <span className="sm:hidden">Match</span>
            </button>

            {/* AI Advisor Button */}
            <button
              id="ai-advisor-btn"
              onClick={onOpenAiAdvisor}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white shadow-xs transition"
              title="Ask AI Admission Counselor"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span className="hidden md:inline">AI Counselor</span>
            </button>

            {/* Comparison Button */}
            <button
              id="compare-drawer-btn"
              onClick={onOpenComparison}
              className="relative p-2 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 transition"
              title="Compare selected universities"
            >
              <Layers className="w-4 h-4" />
              {comparisonCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-indigo-600 text-white text-[10px] font-bold rounded-full h-4.5 w-4.5 flex items-center justify-center ring-2 ring-white">
                  {comparisonCount}
                </span>
              )}
            </button>

            {/* Shortlist Button */}
            <button
              id="shortlist-drawer-btn"
              onClick={onOpenShortlist}
              className="relative p-2 rounded-lg bg-slate-50 hover:bg-slate-100 text-amber-600 border border-slate-200 transition"
              title="View Shortlist & Application Tracker"
            >
              <Bookmark className="w-4 h-4 fill-amber-500" />
              {shortlistCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-amber-500 text-slate-950 text-[10px] font-bold rounded-full h-4.5 w-4.5 flex items-center justify-center ring-2 ring-white">
                  {shortlistCount}
                </span>
              )}
            </button>

          </div>
        </div>
      </div>
    </header>
  );
};
