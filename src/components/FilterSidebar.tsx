import React from 'react';
import { 
  Filter, 
  RotateCcw, 
  DollarSign, 
  CheckCircle2, 
  Calendar, 
  BookOpen, 
  Building2, 
  FileText,
  HelpCircle
} from 'lucide-react';
import { FilterState, IntakeSeason, DegreeLevel } from '../types';
import { INTAKE_SESSIONS, FIELDS_LIST } from '../data/universities';
import { SupportedCurrency, formatTuition } from '../utils/currency';

interface FilterSidebarProps {
  filters: FilterState;
  onFilterChange: (newFilters: Partial<FilterState>) => void;
  onResetFilters: () => void;
  currentCurrency: SupportedCurrency;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  onOpenMoiGuide: () => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filters,
  onFilterChange,
  onResetFilters,
  currentCurrency,
  isOpenMobile,
  onCloseMobile,
  onOpenMoiGuide,
}) => {
  const handleIntakeToggle = (intake: IntakeSeason) => {
    const exists = filters.selectedSessions.includes(intake);
    const updated = exists
      ? filters.selectedSessions.filter((s) => s !== intake)
      : [...filters.selectedSessions, intake];
    onFilterChange({ selectedSessions: updated });
  };

  const handleFieldToggle = (field: string) => {
    const exists = filters.selectedFields.includes(field);
    const updated = exists
      ? filters.selectedFields.filter((f) => f !== field)
      : [...filters.selectedFields, field];
    onFilterChange({ selectedFields: updated });
  };

  const sidebarContent = (
    <div className="space-y-6">
      
      {/* Header & Reset */}
      <div className="flex items-center justify-between pb-3.5 border-b border-slate-200">
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-indigo-600" />
          <h2 className="font-bold text-slate-900 text-sm">Refine Match</h2>
        </div>
        <button
          onClick={onResetFilters}
          className="text-xs font-semibold text-slate-500 hover:text-indigo-600 flex items-center space-x-1 transition"
          title="Reset all filters to default"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset All</span>
        </button>
      </div>

      {/* 1. Maximum Annual Tuition Budget Slider */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center">
            <DollarSign className="w-3 h-3 mr-1 text-emerald-600" />
            Max Annual Tuition
          </label>
          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
            {filters.maxTuitionUsd >= 65000 ? 'Any Budget' : `≤ ${formatTuition(filters.maxTuitionUsd, currentCurrency)}/yr`}
          </span>
        </div>
        <input
          id="tuition-slider"
          type="range"
          min={0}
          max={65000}
          step={2000}
          value={filters.maxTuitionUsd}
          onChange={(e) => onFilterChange({ maxTuitionUsd: Number(e.target.value) })}
          className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
        />
        <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-medium">
          <span>Free (€0)</span>
          <span>$20k</span>
          <span>$40k</span>
          <span>$65k+</span>
        </div>
      </div>

      {/* 2. English Proficiency: IELTS vs MOI Route */}
      <div className="p-3 rounded-lg bg-amber-50/70 border border-amber-200 space-y-2.5">
        <div className="flex items-center justify-between">
          <label className="text-[10px] font-bold uppercase tracking-wider text-amber-900 flex items-center">
            <FileText className="w-3 h-3 mr-1 text-amber-700" />
            English Route
          </label>
          <button
            onClick={onOpenMoiGuide}
            className="text-[10px] text-amber-800 font-bold hover:underline flex items-center"
          >
            <HelpCircle className="w-2.5 h-2.5 mr-0.5" />
            MOI Info
          </button>
        </div>

        {/* MOI Toggle */}
        <label className="flex items-start space-x-2.5 cursor-pointer">
          <input
            id="sidebar-moi-checkbox"
            type="checkbox"
            checked={filters.moiOnly}
            onChange={(e) => onFilterChange({ moiOnly: e.target.checked })}
            className="mt-0.5 w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300 bg-white"
          />
          <div className="text-xs">
            <span className="font-bold text-slate-900">
              MOI Letter Accepted
            </span>
            <p className="text-[10px] text-slate-500 leading-tight mt-0.5">
              Waiver with Medium of Instruction certificate from previous university.
            </p>
          </div>
        </label>

        {/* Max IELTS score required */}
        <div className="pt-2 border-t border-amber-200/80">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-bold text-slate-600">
              Target IELTS Band:
            </span>
            <span className="text-xs font-bold text-indigo-600">
              {filters.maxIeltsScore >= 7.5 ? 'Any (7.5+)' : `≤ ${filters.maxIeltsScore}`}
            </span>
          </div>
          <div className="grid grid-cols-4 gap-1">
            {[6.0, 6.5, 7.0, 7.5].map((score) => (
              <button
                key={score}
                onClick={() => onFilterChange({ maxIeltsScore: score })}
                className={`py-1 text-xs rounded-md font-bold transition border ${
                  filters.maxIeltsScore === score
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                {score === 7.5 ? 'Any' : score}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Target Intake Session */}
      <div>
        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center mb-2">
          <Calendar className="w-3 h-3 mr-1 text-indigo-600" />
          Next Available Session
        </label>
        <div className="space-y-1.5">
          {INTAKE_SESSIONS.map((session) => {
            const isSelected = filters.selectedSessions.includes(session);
            return (
              <label
                key={session}
                className="flex items-center space-x-2.5 text-xs text-slate-700 cursor-pointer hover:text-indigo-600"
              >
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => handleIntakeToggle(session)}
                  className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300 bg-white"
                />
                <span className="font-medium">{session}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* 4. Field of Study */}
      <div>
        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center mb-2">
          <BookOpen className="w-3 h-3 mr-1 text-indigo-600" />
          Popular Fields
        </label>
        <div className="space-y-1.5 max-h-44 overflow-y-auto pr-1 scrollbar-thin">
          {FIELDS_LIST.map((field) => {
            const isSelected = filters.selectedFields.includes(field);
            return (
              <label
                key={field}
                className="flex items-center space-x-2.5 text-xs text-slate-700 cursor-pointer hover:text-indigo-600"
              >
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => handleFieldToggle(field)}
                  className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300 bg-white"
                />
                <span className="font-medium truncate">{field}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* 5. Institution Type */}
      <div>
        <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center mb-2">
          <Building2 className="w-3 h-3 mr-1 text-indigo-600" />
          Institution Type
        </label>
        <div className="grid grid-cols-3 gap-1">
          {(['All', 'Public', 'Private'] as const).map((type) => (
            <button
              key={type}
              onClick={() => onFilterChange({ institutionType: type })}
              className={`py-1.5 text-xs rounded-lg font-bold transition border ${
                filters.institutionType === type
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block w-72 shrink-0">
        <div className="sticky top-20 bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
          {sidebarContent}
        </div>
      </aside>

      {/* Mobile Drawer */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity"
            onClick={onCloseMobile}
          />
          <div className="relative ml-auto w-full max-w-xs bg-white h-full p-6 overflow-y-auto shadow-xl z-10 flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <span className="font-bold text-slate-900 text-sm">Filter Criteria</span>
              <button
                onClick={onCloseMobile}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700"
              >
                ✕
              </button>
            </div>
            {sidebarContent}
            <div className="pt-6 mt-auto">
              <button
                onClick={onCloseMobile}
                className="w-full py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xs"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
