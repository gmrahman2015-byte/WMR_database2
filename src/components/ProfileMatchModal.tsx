import React, { useState } from 'react';
import { 
  X, 
  Compass, 
  Check, 
  Sparkles, 
  DollarSign, 
  FileCheck2, 
  GraduationCap, 
  Globe, 
  Calendar,
  BookOpen,
  ArrowRight,
  TrendingUp
} from 'lucide-react';
import { StudentProfile, DegreeLevel, IntakeSeason, MatchResult, University } from '../types';
import { COUNTRIES_LIST, FIELDS_LIST, INTAKE_SESSIONS } from '../data/universities';
import { evaluateUniversityMatch } from '../utils/matcher';

interface ProfileMatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  universities: University[];
  onApplyMatches: (results: MatchResult[]) => void;
}

export const ProfileMatchModal: React.FC<ProfileMatchModalProps> = ({
  isOpen,
  onClose,
  universities,
  onApplyMatches,
}) => {
  const [profile, setProfile] = useState<StudentProfile>({
    targetCountry: [],
    degreeLevel: 'Masters',
    maxAnnualBudgetUsd: 15000,
    hasIelts: false,
    ieltsBand: 6.5,
    hasMoiLetter: true,
    previousDegreeEnglish: true,
    targetIntake: 'Fall 2026',
    fieldOfInterest: 'Computer Science & IT',
    gpa: 3.2,
  });

  const [activeStep, setActiveStep] = useState<number>(1);

  if (!isOpen) return null;

  const handleCountryToggle = (country: string) => {
    if (country === 'Any') {
      setProfile((prev) => ({ ...prev, targetCountry: [] }));
      return;
    }
    const exists = profile.targetCountry.includes(country);
    const updated = exists
      ? profile.targetCountry.filter((c) => c !== country)
      : [...profile.targetCountry, country];
    setProfile((prev) => ({ ...prev, targetCountry: updated }));
  };

  const handleCalculateMatches = () => {
    const results = universities.map((uni) => evaluateUniversityMatch(uni, profile));
    results.sort((a, b) => b.matchScore - a.matchScore);
    onApplyMatches(results);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-5 sm:p-6 bg-indigo-700 text-white flex items-start justify-between">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-md text-xs font-semibold bg-white/15 backdrop-blur-md mb-2 border border-white/20">
              <Sparkles className="w-3.5 h-3.5 text-indigo-200" />
              <span>Smart Admission Profile</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold">University Fit Evaluator</h2>
            <p className="text-xs sm:text-sm text-indigo-100 mt-1">
              Enter your academic criteria to rank universities by admission probability and eligibility.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Wizard Progress Steps */}
        <div className="flex border-b border-slate-200 bg-slate-50 text-xs font-bold">
          {[
            { step: 1, label: '1. Destination & Level' },
            { step: 2, label: '2. Budget & English Route' },
            { step: 3, label: '3. Field & Intake' },
          ].map((s) => (
            <button
              key={s.step}
              onClick={() => setActiveStep(s.step)}
              className={`flex-1 py-3 px-2 text-center border-b-2 transition font-semibold ${
                activeStep === s.step
                  ? 'border-indigo-600 text-indigo-600 bg-white'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Step Content */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1 text-slate-800">
          
          {/* STEP 1: Destination & Degree Level */}
          {activeStep === 1 && (
            <div className="space-y-5">
              
              {/* Degree Level */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center mb-2.5">
                  <GraduationCap className="w-4 h-4 mr-1 text-indigo-600" />
                  Select Target Degree Level
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(['Bachelor', 'Masters', 'PhD', 'Vocational'] as DegreeLevel[]).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setProfile((p) => ({ ...p, degreeLevel: lvl }))}
                      className={`p-3 rounded-lg text-xs font-bold text-center border transition ${
                        profile.degreeLevel === lvl
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              {/* Target Countries */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center">
                    <Globe className="w-4 h-4 mr-1 text-indigo-600" />
                    Target Country / Destinations
                  </label>
                  <span className="text-xs text-slate-500 font-medium">
                    {profile.targetCountry.length === 0 ? 'Any Destination' : `${profile.targetCountry.length} selected`}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5 max-h-48 overflow-y-auto pr-1">
                  <button
                    type="button"
                    onClick={() => handleCountryToggle('Any')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                      profile.targetCountry.length === 0
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    🌍 Any / Global
                  </button>

                  {COUNTRIES_LIST.map((c) => {
                    const isSelected = profile.targetCountry.includes(c.name);
                    return (
                      <button
                        key={c.code}
                        type="button"
                        onClick={() => handleCountryToggle(c.name)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition flex items-center space-x-1.5 ${
                          isSelected
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        <span>{c.flag}</span>
                        <span>{c.name}</span>
                        {isSelected && <Check className="w-3 h-3 text-white stroke-[3]" />}
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>
          )}

          {/* STEP 2: Budget & English Route */}
          {activeStep === 2 && (
            <div className="space-y-5">
              
              {/* Max Annual Budget */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center">
                    <DollarSign className="w-4 h-4 mr-1 text-emerald-600" />
                    Maximum Annual Tuition Budget (USD)
                  </label>
                  <span className="text-sm font-bold text-emerald-700">
                    {profile.maxAnnualBudgetUsd === 0 ? 'Free (€0) Tuition Only' : `$${profile.maxAnnualBudgetUsd.toLocaleString()} / year`}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={60000}
                  step={2500}
                  value={profile.maxAnnualBudgetUsd}
                  onChange={(e) => setProfile((p) => ({ ...p, maxAnnualBudgetUsd: Number(e.target.value) }))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
                <div className="grid grid-cols-4 gap-2 mt-3 text-center">
                  {[0, 5000, 15000, 35000].map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setProfile((p) => ({ ...p, maxAnnualBudgetUsd: b }))}
                      className="py-1 px-2 text-xs rounded-lg font-semibold bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100"
                    >
                      {b === 0 ? 'Zero / €0' : `≤ $${b / 1000}k`}
                    </button>
                  ))}
                </div>
              </div>

              {/* English Proficiency Route */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center">
                  <FileCheck2 className="w-4 h-4 mr-1 text-indigo-600" />
                  Your English Language Route
                </label>

                {/* Option 1: MOI Letter Route */}
                <label className="flex items-start space-x-3 cursor-pointer p-3 rounded-lg bg-white border border-slate-200 hover:border-slate-300 transition shadow-2xs">
                  <input
                    type="radio"
                    name="englishRoute"
                    checked={profile.hasMoiLetter && !profile.hasIelts}
                    onChange={() => setProfile((p) => ({ ...p, hasMoiLetter: true, hasIelts: false }))}
                    className="mt-0.5 w-4 h-4 text-indigo-600 accent-indigo-600"
                  />
                  <div>
                    <span className="font-bold text-xs text-slate-900 block">
                      I want to apply using MOI (Medium of Instruction) Letter
                    </span>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      My previous degree/school was taught in English. I want IELTS waiver options in Germany, UK, Malaysia, Poland, etc.
                    </p>
                  </div>
                </label>

                {/* Option 2: Formal IELTS Route */}
                <label className="flex items-start space-x-3 cursor-pointer p-3 rounded-lg bg-white border border-slate-200 hover:border-slate-300 transition shadow-2xs">
                  <input
                    type="radio"
                    name="englishRoute"
                    checked={profile.hasIelts}
                    onChange={() => setProfile((p) => ({ ...p, hasIelts: true, hasMoiLetter: false }))}
                    className="mt-0.5 w-4 h-4 text-indigo-600 accent-indigo-600"
                  />
                  <div className="flex-1">
                    <span className="font-bold text-xs text-slate-900 block">
                      I have an IELTS Score
                    </span>
                    {profile.hasIelts && (
                      <div className="flex items-center space-x-2 mt-2">
                        <span className="text-xs text-slate-600">Overall Band:</span>
                        <select
                          value={profile.ieltsBand}
                          onChange={(e) => setProfile((p) => ({ ...p, ieltsBand: Number(e.target.value) }))}
                          className="bg-slate-50 border border-slate-300 text-xs font-bold rounded-lg px-2 py-1 text-slate-900 focus:ring-1 focus:ring-indigo-600"
                        >
                          {[5.5, 6.0, 6.5, 7.0, 7.5, 8.0, 8.5].map((b) => (
                            <option key={b} value={b}>
                              Band {b}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>
                </label>
              </div>

            </div>
          )}

          {/* STEP 3: Field of Interest & Intake */}
          {activeStep === 3 && (
            <div className="space-y-5">
              
              {/* Field of Interest */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center mb-2.5">
                  <BookOpen className="w-4 h-4 mr-1 text-indigo-600" />
                  Primary Field of Interest
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
                  {FIELDS_LIST.map((field) => (
                    <button
                      key={field}
                      type="button"
                      onClick={() => setProfile((p) => ({ ...p, fieldOfInterest: field }))}
                      className={`p-2.5 rounded-lg text-xs font-semibold text-left border transition ${
                        profile.fieldOfInterest === field
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {field}
                    </button>
                  ))}
                </div>
              </div>

              {/* Target Intake Session */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center mb-2.5">
                  <Calendar className="w-4 h-4 mr-1 text-indigo-600" />
                  Target Intake Session
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(['Fall 2026', 'Winter 2026', 'Spring 2027', 'Summer 2027', 'Rolling', 'Any'] as const).map((session) => (
                    <button
                      key={session}
                      type="button"
                      onClick={() => setProfile((p) => ({ ...p, targetIntake: session as any }))}
                      className={`py-2 px-3 rounded-lg text-xs font-bold border transition ${
                        profile.targetIntake === session
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {session}
                    </button>
                  ))}
                </div>
              </div>

            </div>
          )}

        </div>

        {/* Footer Navigation */}
        <div className="p-4 sm:p-5 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
          {activeStep > 1 ? (
            <button
              onClick={() => setActiveStep((s) => s - 1)}
              className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900 transition"
            >
              Back
            </button>
          ) : (
            <div />
          )}

          {activeStep < 3 ? (
            <button
              onClick={() => setActiveStep((s) => s + 1)}
              className="px-5 py-2 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white flex items-center space-x-1.5 shadow-xs transition"
            >
              <span>Next Step</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              id="calculate-matches-btn"
              onClick={handleCalculateMatches}
              className="px-5 py-2.5 rounded-lg text-xs sm:text-sm font-bold bg-indigo-600 hover:bg-indigo-700 text-white flex items-center space-x-2 shadow-xs transition"
            >
              <TrendingUp className="w-4 h-4" />
              <span>Calculate Matches & Show Ranked List</span>
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
