import React from 'react';
import { 
  Globe, 
  ExternalLink, 
  Layers, 
  Bookmark, 
  CheckCircle2, 
  Clock, 
  Award, 
  FileCheck, 
  GraduationCap, 
  ChevronRight,
  Info,
  DollarSign
} from 'lucide-react';
import { University, DegreeLevel } from '../types';
import { SupportedCurrency, formatTuitionRange, calculateDaysLeft } from '../utils/currency';

interface UniversityCardProps {
  university: University;
  currentCurrency: SupportedCurrency;
  onOpenDetails: (uni: University) => void;
  isCompared: boolean;
  onToggleCompare: (uni: University) => void;
  isShortlisted: boolean;
  onToggleShortlist: (uni: University) => void;
  matchScore?: number;
}

export const UniversityCard: React.FC<UniversityCardProps> = ({
  university,
  currentCurrency,
  onOpenDetails,
  isCompared,
  onToggleCompare,
  isShortlisted,
  onToggleShortlist,
  matchScore,
}) => {
  const deadlineInfo = calculateDaysLeft(university.nextDeadline);

  return (
    <div className="group bg-white rounded-xl border border-slate-200 shadow-xs hover:shadow-md hover:border-slate-300 transition flex flex-col overflow-hidden">
      
      {/* Top Banner Image & Tags */}
      <div className="relative h-40 sm:h-44 w-full overflow-hidden bg-slate-100">
        <img
          src={university.image}
          alt={university.name}
          className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-300"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/25 to-transparent" />

        {/* Top Badges Overlay */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-start justify-between">
          <div className="flex flex-wrap gap-1.5 items-center">
            {/* Country Pill */}
            <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-white/95 text-slate-800 shadow-xs border border-slate-200/50">
              <span>{university.flagEmoji}</span>
              <span>{university.country}</span>
            </span>

            {/* World Ranking Badge */}
            {university.worldRanking && (
              <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-indigo-600 text-white shadow-xs">
                <Award className="w-3 h-3 text-amber-300" />
                <span>QS #{university.worldRanking}</span>
              </span>
            )}

            {/* Custom Highlight Badge */}
            {university.highlightBadge && (
              <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 uppercase">
                {university.highlightBadge}
              </span>
            )}
          </div>

          {/* Action Icons: Bookmark & Compare */}
          <div className="flex items-center space-x-1">
            <button
              onClick={() => onToggleCompare(university)}
              className={`p-1.5 rounded-lg transition shadow-xs ${
                isCompared
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white/90 text-slate-700 hover:bg-indigo-600 hover:text-white'
              }`}
              title={isCompared ? 'Remove from Compare' : 'Add to Compare'}
            >
              <Layers className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => onToggleShortlist(university)}
              className={`p-1.5 rounded-lg transition shadow-xs ${
                isShortlisted
                  ? 'bg-amber-500 text-slate-950'
                  : 'bg-white/90 text-slate-700 hover:bg-amber-500 hover:text-slate-950'
              }`}
              title={isShortlisted ? 'Saved in Shortlist' : 'Save / Shortlist'}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isShortlisted ? 'fill-slate-950' : ''}`} />
            </button>
          </div>
        </div>

        {/* Bottom Banner Info: City & Match Score */}
        <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-end justify-between">
          <div className="text-xs text-white font-medium flex items-center space-x-1 drop-shadow">
            <Globe className="w-3 h-3 text-indigo-300" />
            <span>{university.city}, {university.country}</span>
          </div>

          {matchScore !== undefined && (
            <div className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-emerald-500 text-white shadow-xs">
              <span>{matchScore}% Match</span>
            </div>
          )}
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3.5">
        
        {/* University Name & Description */}
        <div>
          <h3 
            onClick={() => onOpenDetails(university)}
            className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition cursor-pointer line-clamp-1 mb-1"
            title={university.name}
          >
            {university.name}
          </h3>
          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
            {university.description}
          </p>
        </div>

        {/* Degree Levels Offered */}
        <div className="flex flex-wrap gap-1">
          {university.levelsOffered.map((lvl) => (
            <span
              key={lvl}
              className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-100 text-slate-700 border border-slate-200"
            >
              <GraduationCap className="w-2.5 h-2.5 mr-1 text-indigo-600" />
              {lvl}
            </span>
          ))}
        </div>

        {/* Structured Spec Rows: Tuition, Language, Next Intake */}
        <div className="space-y-1.5 py-2.5 border-y border-slate-100 text-xs">
          
          <div className="flex justify-between items-center">
            <span className="text-slate-400 font-medium">Tuition</span>
            <div className="text-right">
              <span className="font-bold text-slate-800">
                {formatTuitionRange(university.minTuitionUsdPerYear, university.maxTuitionUsdPerYear, currentCurrency)}
              </span>
              <span className="text-[10px] text-slate-400 block">
                {university.tuitionLocalRange}
              </span>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-slate-400 font-medium">Language</span>
            <div>
              {university.moiAccepted ? (
                <span className="font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded text-[10px]">
                  MOI Accepted
                </span>
              ) : (
                <span className="font-bold text-slate-700">
                  IELTS {university.minIeltsScore}+
                </span>
              )}
            </div>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-slate-400 font-medium">Next Intake</span>
            <span className="font-bold text-indigo-600">
              {university.nextSession} ({university.deadlineFormatted})
            </span>
          </div>

        </div>

        {/* Action Buttons: Direct Admission Link & Details Modal */}
        <div className="pt-1 flex items-center gap-2">
          
          {/* Direct University Admission Link */}
          <a
            id={`admission-link-${university.id}`}
            href={university.admissionUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center space-x-1.5 py-2 px-3 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs transition"
            title="Open official university admission page"
          >
            <span>Visit Admission Page</span>
            <ExternalLink className="w-3 h-3 text-indigo-200" />
          </a>

          {/* Details Modal Trigger */}
          <button
            id={`details-btn-${university.id}`}
            onClick={() => onOpenDetails(university)}
            className="py-2 px-3 rounded-lg text-xs font-bold border border-slate-200 hover:bg-slate-50 text-slate-700 transition flex items-center space-x-1"
          >
            <span>Details</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          </button>

        </div>

      </div>
    </div>
  );
};
