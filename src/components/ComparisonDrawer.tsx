import React from 'react';
import { 
  X, 
  ExternalLink, 
  Trash2, 
  CheckCircle2, 
  Layers, 
  DollarSign, 
  Clock, 
  FileCheck2,
  Award,
  Globe
} from 'lucide-react';
import { University } from '../types';
import { SupportedCurrency, formatTuitionRange, formatTuition } from '../utils/currency';

interface ComparisonDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  comparedUniversities: University[];
  onRemoveUniversity: (id: string) => void;
  onClearAll: () => void;
  currentCurrency: SupportedCurrency;
  onOpenDetails: (uni: University) => void;
}

export const ComparisonDrawer: React.FC<ComparisonDrawerProps> = ({
  isOpen,
  onClose,
  comparedUniversities,
  onRemoveUniversity,
  onClearAll,
  currentCurrency,
  onOpenDetails,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
      <div className="relative w-full max-w-6xl bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
                Side-by-Side Comparison
              </h2>
              <p className="text-[11px] text-slate-500 font-medium">Comparing {comparedUniversities.length} universities</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            {comparedUniversities.length > 0 && (
              <button
                onClick={onClearAll}
                className="text-xs font-semibold text-rose-600 hover:underline flex items-center space-x-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear All</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1">
          {comparedUniversities.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-14 h-14 rounded-xl bg-indigo-50 flex items-center justify-center mx-auto text-indigo-600">
                <Layers className="w-7 h-7" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">No Universities Selected for Comparison</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Click the compare icon on any university card to evaluate tuition, admission requirements, MOI policies, and session intakes side-by-side.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="p-3 font-bold text-[10px] uppercase text-slate-400 w-36 sm:w-44">Feature</th>
                    {comparedUniversities.map((uni) => (
                      <th key={uni.id} className="p-3 min-w-[210px] align-top">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span 
                              onClick={() => onOpenDetails(uni)}
                              className="text-sm font-bold text-slate-900 hover:text-indigo-600 cursor-pointer block"
                            >
                              {uni.name}
                            </span>
                            <span className="text-[11px] text-slate-500 flex items-center space-x-1 mt-0.5">
                              <span>{uni.flagEmoji}</span>
                              <span>{uni.city}, {uni.country}</span>
                            </span>
                          </div>
                          <button
                            onClick={() => onRemoveUniversity(uni.id)}
                            className="text-slate-400 hover:text-rose-500 p-1"
                            title="Remove from comparison"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  
                  {/* World Ranking */}
                  <tr>
                    <td className="p-3 font-semibold text-slate-500 text-xs">QS World Rank:</td>
                    {comparedUniversities.map((uni) => (
                      <td key={uni.id} className="p-3 font-bold text-xs">
                        {uni.worldRanking ? (
                          <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 font-bold border border-indigo-100">
                            #{uni.worldRanking}
                          </span>
                        ) : 'Unranked'}
                      </td>
                    ))}
                  </tr>

                  {/* Annual Tuition */}
                  <tr className="bg-slate-50/50">
                    <td className="p-3 font-semibold text-slate-500 text-xs">Annual Tuition:</td>
                    {comparedUniversities.map((uni) => (
                      <td key={uni.id} className="p-3">
                        <span className="font-bold text-emerald-700 text-xs block">
                          {formatTuitionRange(uni.minTuitionUsdPerYear, uni.maxTuitionUsdPerYear, currentCurrency)}
                        </span>
                        <span className="text-[10px] text-slate-400">{uni.tuitionLocalRange}</span>
                      </td>
                    ))}
                  </tr>

                  {/* English Requirement */}
                  <tr>
                    <td className="p-3 font-semibold text-slate-500 text-xs">IELTS / TOEFL:</td>
                    {comparedUniversities.map((uni) => (
                      <td key={uni.id} className="p-3 font-bold text-xs">
                        IELTS {uni.minIeltsScore}+ / TOEFL {uni.toeflMinScore || 80}+
                      </td>
                    ))}
                  </tr>

                  {/* MOI Acceptance */}
                  <tr className="bg-slate-50/50">
                    <td className="p-3 font-semibold text-slate-500 text-xs">MOI Letter Status:</td>
                    {comparedUniversities.map((uni) => (
                      <td key={uni.id} className="p-3">
                        {uni.moiAccepted ? (
                          <span className="inline-flex items-center text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                            <CheckCircle2 className="w-3 h-3 mr-1 text-emerald-600" />
                            Accepted
                          </span>
                        ) : (
                          <span className="text-[10px] text-rose-600 font-semibold">
                            Test Required
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>

                  {/* Degree Levels */}
                  <tr>
                    <td className="p-3 font-semibold text-slate-500 text-xs">Levels Offered:</td>
                    {comparedUniversities.map((uni) => (
                      <td key={uni.id} className="p-3">
                        <div className="flex flex-wrap gap-1">
                          {uni.levelsOffered.map((l) => (
                            <span key={l} className="px-1.5 py-0.5 text-[10px] font-semibold bg-slate-100 text-slate-700 rounded border border-slate-200">
                              {l}
                            </span>
                          ))}
                        </div>
                      </td>
                    ))}
                  </tr>

                  {/* Next Intake & Deadline */}
                  <tr className="bg-slate-50/50">
                    <td className="p-3 font-semibold text-slate-500 text-xs">Next Intake Session:</td>
                    {comparedUniversities.map((uni) => (
                      <td key={uni.id} className="p-3">
                        <span className="font-bold block text-indigo-600 text-xs">
                          {uni.nextSession}
                        </span>
                        <span className="text-[11px] text-slate-500">{uni.deadlineFormatted}</span>
                      </td>
                    ))}
                  </tr>

                  {/* Living Cost */}
                  <tr>
                    <td className="p-3 font-semibold text-slate-500 text-xs">Est. Living Cost:</td>
                    {comparedUniversities.map((uni) => (
                      <td key={uni.id} className="p-3 text-xs font-medium">
                        ~{formatTuition(uni.averageLivingCostUsdPerYear, currentCurrency)}/yr
                      </td>
                    ))}
                  </tr>

                  {/* Direct Admission Portal Link */}
                  <tr className="bg-slate-50/50">
                    <td className="p-3 font-semibold text-slate-500 text-xs">Admission Link:</td>
                    {comparedUniversities.map((uni) => (
                      <td key={uni.id} className="p-3 space-y-1">
                        <a
                          href={uni.admissionUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs"
                        >
                          <span>Admission Link</span>
                          <ExternalLink className="w-3 h-3 text-indigo-200" />
                        </a>
                      </td>
                    ))}
                  </tr>

                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
