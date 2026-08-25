import React, { useState } from 'react';
import { 
  X, 
  ExternalLink, 
  Award, 
  Globe, 
  DollarSign, 
  FileCheck2, 
  Calendar, 
  Bookmark, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  Layers, 
  Building, 
  GraduationCap,
  Clock,
  ShieldCheck,
  CreditCard,
  Home,
  Check,
  Copy
} from 'lucide-react';
import { University, ProgramInfo } from '../types';
import { SupportedCurrency, formatTuition, formatTuitionRange, calculateDaysLeft } from '../utils/currency';

interface UniversityDetailModalProps {
  university: University | null;
  onClose: () => void;
  currentCurrency: SupportedCurrency;
  isShortlisted: boolean;
  onToggleShortlist: (uni: University) => void;
  onOpenAiAdvisorWithContext: (uni: University) => void;
  isCompared: boolean;
  onToggleCompare: (uni: University) => void;
}

export const UniversityDetailModal: React.FC<UniversityDetailModalProps> = ({
  university,
  onClose,
  currentCurrency,
  isShortlisted,
  onToggleShortlist,
  onOpenAiAdvisorWithContext,
  isCompared,
  onToggleCompare,
}) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [activeTab, setActiveTab] = useState<'programs' | 'english' | 'scholarships' | 'checklist'>('programs');

  if (!university) return null;

  const deadlineInfo = calculateDaysLeft(university.nextDeadline);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(university.admissionUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Modal Header / Banner */}
        <div className="relative h-44 sm:h-52 w-full bg-slate-900 shrink-0">
          <img
            src={university.image}
            alt={university.name}
            className="w-full h-full object-cover opacity-75"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-3.5 right-3.5 p-2 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-white transition shadow-xs"
            title="Close modal"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Banner Overlays */}
          <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-1.5 mb-1">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-white text-slate-800 shadow-xs flex items-center space-x-1">
                  <span>{university.flagEmoji}</span>
                  <span>{university.country}</span>
                </span>
                {university.worldRanking && (
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-600 text-white flex items-center space-x-1">
                    <Award className="w-3 h-3 text-amber-300" />
                    <span>QS Rank #{university.worldRanking}</span>
                  </span>
                )}
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-800/80 text-slate-200">
                  {university.institutionType} • {university.campusType}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white leading-tight">
                {university.name}
              </h2>
              <p className="text-xs text-slate-300 flex items-center space-x-1 mt-0.5">
                <Globe className="w-3.5 h-3.5 text-indigo-300" />
                <span>{university.city}, {university.country}</span>
              </p>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => onToggleCompare(university)}
                className={`p-2 rounded-lg font-bold text-xs transition flex items-center space-x-1 shadow-xs ${
                  isCompared
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white/90 text-slate-800 hover:bg-white'
                }`}
                title="Compare with other universities"
              >
                <Layers className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{isCompared ? 'Comparing' : 'Compare'}</span>
              </button>

              <button
                onClick={() => onToggleShortlist(university)}
                className={`p-2 rounded-lg font-bold text-xs transition flex items-center space-x-1 shadow-xs ${
                  isShortlisted
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-white/90 text-slate-800 hover:bg-white'
                }`}
                title="Add to My Shortlist & Application Tracker"
              >
                <Bookmark className={`w-3.5 h-3.5 ${isShortlisted ? 'fill-slate-950' : ''}`} />
                <span className="hidden sm:inline">{isShortlisted ? 'Saved' : 'Shortlist'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center space-x-2 px-5 pt-2.5 border-b border-slate-200 bg-slate-50 text-xs sm:text-sm font-bold overflow-x-auto">
          <button
            onClick={() => setActiveTab('programs')}
            className={`py-2 px-3 border-b-2 transition whitespace-nowrap ${
              activeTab === 'programs'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Programs & Intakes ({university.programs.length})
          </button>
          <button
            onClick={() => setActiveTab('english')}
            className={`py-2 px-3 border-b-2 transition whitespace-nowrap ${
              activeTab === 'english'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            IELTS & MOI Rules
          </button>
          <button
            onClick={() => setActiveTab('scholarships')}
            className={`py-2 px-3 border-b-2 transition whitespace-nowrap ${
              activeTab === 'scholarships'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Scholarships & Fees
          </button>
          <button
            onClick={() => setActiveTab('checklist')}
            className={`py-2 px-3 border-b-2 transition whitespace-nowrap ${
              activeTab === 'checklist'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Admission Checklist
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1 text-slate-800">
          
          {/* TAB 1: Programs & Intakes */}
          {activeTab === 'programs' && (
            <div className="space-y-5">
              
              {/* Quick Summary Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-[10px] font-bold uppercase text-slate-500 block">Annual Tuition:</span>
                  <span className="text-xs sm:text-sm font-bold text-emerald-700">
                    {formatTuitionRange(university.minTuitionUsdPerYear, university.maxTuitionUsdPerYear, currentCurrency)}
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-[10px] font-bold uppercase text-slate-500 block">Next Available Session:</span>
                  <span className="text-xs sm:text-sm font-bold text-indigo-600">
                    {university.nextSession}
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-[10px] font-bold uppercase text-slate-500 block">Application Deadline:</span>
                  <span className="text-xs sm:text-sm font-bold text-slate-900">
                    {university.deadlineFormatted}
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-[10px] font-bold uppercase text-slate-500 block">Est. Living Cost:</span>
                  <span className="text-xs sm:text-sm font-bold text-slate-900">
                    {formatTuition(university.averageLivingCostUsdPerYear, currentCurrency)}/yr
                  </span>
                </div>
              </div>

              {/* Programs Table */}
              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2.5 flex items-center justify-between">
                  <span>Available Programs & Degree Offerings</span>
                  <span className="text-[11px] text-slate-500 lowercase font-normal">{university.programs.length} popular programs</span>
                </h4>
                <div className="space-y-2">
                  {university.programs.map((prog, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-lg bg-white border border-slate-200 hover:border-indigo-300 transition flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 shadow-xs"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-100">
                            {prog.level}
                          </span>
                          <h5 className="font-bold text-xs sm:text-sm text-slate-900">
                            {prog.name}
                          </h5>
                        </div>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                          <span>⏱️ {prog.duration}</span>
                          <span>📚 {prog.field}</span>
                          <span className="font-bold text-emerald-700">
                            💰 {prog.tuitionUsdPerYear === 0 ? 'Free' : formatTuition(prog.tuitionUsdPerYear, currentCurrency) + '/yr'}
                          </span>
                          <span>📝 IELTS {prog.ieltsRequired}+</span>
                          {prog.moiAccepted && (
                            <span className="text-amber-800 font-bold bg-amber-50 px-1 rounded border border-amber-200 text-[10px]">
                              ✓ MOI Accepted
                            </span>
                          )}
                        </div>
                        {prog.moiNotes && (
                          <p className="text-[10px] text-slate-500 italic">
                            Note: {prog.moiNotes}
                          </p>
                        )}
                      </div>

                      <a
                        href={prog.admissionUrl || university.admissionUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white transition shrink-0 shadow-xs"
                      >
                        <span>Apply Program</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: IELTS & MOI Rules */}
          {activeTab === 'english' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-200 space-y-2.5">
                <div className="flex items-center space-x-2">
                  <FileCheck2 className="w-4 h-4 text-amber-700" />
                  <h4 className="font-bold text-xs text-amber-950 uppercase tracking-wide">
                    MOI (Medium of Instruction) Acceptance Policy
                  </h4>
                </div>
                <div className="text-xs text-slate-800 space-y-1.5 leading-relaxed">
                  <p>
                    <strong>Status:</strong>{' '}
                    {university.moiAccepted ? (
                      <span className="text-emerald-700 font-bold bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                        Accepted / Eligible for Waiver
                      </span>
                    ) : (
                      <span className="text-rose-700 font-bold bg-rose-50 px-1.5 py-0.5 rounded border border-rose-200">
                        Strict English Test Required (No MOI)
                      </span>
                    )}
                  </p>
                  <p>
                    <strong>Conditions & Guidelines:</strong> {university.moiConditions}
                  </p>
                </div>
              </div>

              {/* Standard Test Requirements */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-[10px] font-bold text-slate-500 uppercase">IELTS Academic:</span>
                  <p className="text-base font-bold text-slate-900 mt-0.5">
                    {university.minIeltsScore} Overall
                  </p>
                  <span className="text-[10px] text-slate-400">Min 6.0 in each component</span>
                </div>

                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-[10px] font-bold text-slate-500 uppercase">TOEFL iBT:</span>
                  <p className="text-base font-bold text-slate-900 mt-0.5">
                    {university.toeflMinScore ? `${university.toeflMinScore}+` : 'Not Specified'}
                  </p>
                  <span className="text-[10px] text-slate-400">Internet-based test score</span>
                </div>

                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <span className="text-[10px] font-bold text-slate-500 uppercase">Duolingo English:</span>
                  <p className="text-base font-bold text-slate-900 mt-0.5">
                    {university.duolingoAccepted ? `${university.minDuolingoScore || 105}+` : 'Not Accepted'}
                  </p>
                  <span className="text-[10px] text-slate-400">
                    {university.duolingoAccepted ? 'Accepted online test' : 'Requires IELTS/TOEFL'}
                  </span>
                </div>
              </div>

              {/* AI Counselor Banner */}
              <div className="p-3.5 rounded-lg bg-indigo-50 border border-indigo-200 flex items-center justify-between gap-3">
                <div>
                  <h5 className="font-bold text-xs text-indigo-900">
                    Unsure if your previous university MOI certificate will be approved?
                  </h5>
                  <p className="text-[11px] text-indigo-700">
                    Ask our AI Admission Counselor for sample certificate wording and embassy advice.
                  </p>
                </div>
                <button
                  onClick={() => onOpenAiAdvisorWithContext(university)}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shrink-0 shadow-xs"
                >
                  Verify with AI
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: Scholarships & Fees */}
          {activeTab === 'scholarships' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-purple-50/80 border border-purple-200 space-y-2">
                <div className="flex items-center space-x-2">
                  <Award className="w-4 h-4 text-purple-700" />
                  <h4 className="font-bold text-xs text-purple-950 uppercase tracking-wide">
                    Scholarship & Funding Opportunities
                  </h4>
                </div>
                <p className="text-xs text-slate-800 leading-relaxed">
                  {university.scholarshipDetails}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="flex items-center space-x-2 text-[10px] font-bold text-slate-500 uppercase mb-1">
                    <CreditCard className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Application Fee:</span>
                  </div>
                  <p className="text-sm font-bold text-slate-900">
                    {university.applicationFeeUsd === 0 ? 'Free Application (€0 / $0)' : `$${university.applicationFeeUsd} USD`}
                  </p>
                </div>

                <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="flex items-center space-x-2 text-[10px] font-bold text-slate-500 uppercase mb-1">
                    <Home className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Estimated Living Expenses:</span>
                  </div>
                  <p className="text-sm font-bold text-slate-900">
                    ~{formatTuition(university.averageLivingCostUsdPerYear, currentCurrency)} / year
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Admission Checklist */}
          {activeTab === 'checklist' && (
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Standard International Application Requirements
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {[
                  { title: 'Academic Transcripts & Certificates', desc: 'Translated and notarized if not in English' },
                  { title: university.moiAccepted ? 'English MOI Certificate OR IELTS Score' : 'Official IELTS / TOEFL Score Report', desc: 'Issued by test provider or university registrar' },
                  { title: 'Statement of Purpose (SOP)', desc: '1-2 pages explaining motivation, goals, and academic fit' },
                  { title: '2-3 Letters of Recommendation (LOR)', desc: 'From professors or employers' },
                  { title: 'Updated Academic Curriculum Vitae (CV)', desc: 'EuroPass or standard international format' },
                  { title: 'Valid Passport', desc: 'Valid for at least 18 months beyond study period' },
                  { title: 'Financial Solvency Proof / Bank Statement', desc: 'Required for visa application and admission' },
                  { title: 'Portfolio / Research Proposal', desc: 'For Design, Architecture, or PhD applicants' },
                ].map((item, i) => (
                  <div key={i} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 flex items-start space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-slate-900 block text-xs">{item.title}</span>
                      <span className="text-[10px] text-slate-500">{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer Bar */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center space-x-2">
            <button
              onClick={handleCopyLink}
              className="px-3 py-2 rounded-lg text-xs font-bold bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 transition flex items-center space-x-1.5 shadow-xs"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedLink ? 'Copied Link!' : 'Copy Portal URL'}</span>
            </button>
          </div>

          <div className="flex items-center space-x-2">
            {/* Direct Official Admission Portal */}
            <a
              id="modal-direct-admission-btn"
              href={university.admissionUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs transition"
            >
              <span>Visit Official Admission Portal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
