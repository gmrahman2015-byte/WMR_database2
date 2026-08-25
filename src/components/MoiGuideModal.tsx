import React, { useState } from 'react';
import { 
  X, 
  BookOpenCheck, 
  FileText, 
  CheckCircle2, 
  AlertTriangle, 
  Copy, 
  Check, 
  Globe2, 
  ShieldAlert,
  GraduationCap
} from 'lucide-react';

interface MoiGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MoiGuideModal: React.FC<MoiGuideModalProps> = ({ isOpen, onClose }) => {
  const [copiedTemplate, setCopiedTemplate] = useState(false);

  if (!isOpen) return null;

  const moiTemplateText = `TO WHOM IT MAY CONCERN

Date: [DD/MM/YYYY]

MEDIUM OF INSTRUCTION CERTIFICATE

This is to certify that [Student Full Name], Registration/Roll No: [12345678], was a full-time student of [Your University Name], [Country] from [Start Year] to [Graduation Year].

[He/She] has successfully completed the degree requirements for [Degree Title, e.g., Bachelor of Science in Computer Science and Engineering].

It is hereby confirmed that the entire curriculum, course lectures, laboratory work, examinations, and final thesis/project for the aforementioned program were conducted strictly in the ENGLISH language as the official Medium of Instruction (MOI).

This certificate is issued upon the student's request for higher education admission purposes abroad.

Sincerely,

_________________________
[Name of Registrar / Controller of Examinations]
Office of the Registrar
[University Name & Official Stamp / Seal]
[University Email & Phone]`;

  const handleCopy = () => {
    navigator.clipboard.writeText(moiTemplateText);
    setCopiedTemplate(true);
    setTimeout(() => setCopiedTemplate(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="p-5 sm:p-6 bg-slate-900 text-white flex items-start justify-between shrink-0">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-md text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 mb-2">
              <BookOpenCheck className="w-3.5 h-3.5" />
              <span>International Student Handbook</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold">
              Medium of Instruction (MOI) Guide
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              How to waive IELTS/TOEFL requirements using an official English Medium certificate.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1 text-slate-800 text-xs sm:text-sm leading-relaxed">
          
          {/* What is MOI */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <h3 className="font-bold text-sm sm:text-base text-slate-900 flex items-center space-x-2">
              <FileText className="w-4 h-4 text-indigo-600" />
              <span>What is a Medium of Instruction (MOI) Certificate?</span>
            </h3>
            <p className="text-slate-600">
              An <strong>MOI Letter</strong> is an official document issued by your previous university registrar, examination controller, or high school board stating that 100% of your course syllabus, exams, and lectures were delivered in <strong>English</strong>.
            </p>
            <p className="text-slate-600">
              Many international universities in Europe, Asia, and select institutions in the UK/US will <strong>waive formal IELTS or TOEFL requirements</strong> upon receipt of this official certificate.
            </p>
          </div>

          {/* Country Acceptance Matrix */}
          <div>
            <h3 className="font-bold text-sm sm:text-base text-slate-900 mb-3 flex items-center space-x-2">
              <Globe2 className="w-4 h-4 text-indigo-600" />
              <span>Country-by-Country MOI Acceptance Overview</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <div className="flex items-center space-x-2 font-bold text-slate-900 text-sm">
                  <span>🇩🇪 Germany</span>
                  <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded font-bold">High Acceptance</span>
                </div>
                <p className="text-slate-600">
                  Most public universities (TUM, RWTH Aachen, FAU, Stuttgart, Bremen) accept an MOI letter for English-taught Masters if your Bachelor was completed entirely in English.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <div className="flex items-center space-x-2 font-bold text-slate-900 text-sm">
                  <span>🇲🇾 Malaysia</span>
                  <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded font-bold">High Acceptance</span>
                </div>
                <p className="text-slate-600">
                  Universiti Malaya (UM), UTM, USM, and private campuses accept official MOI letters for post-graduate admissions.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <div className="flex items-center space-x-2 font-bold text-slate-900 text-sm">
                  <span>🇵🇱 Poland & 🇭🇺 Hungary</span>
                  <span className="text-[10px] bg-indigo-50 text-indigo-700 border border-indigo-200 px-2 py-0.5 rounded font-bold">Very Friendly</span>
                </div>
                <p className="text-slate-600">
                  Warsaw, Debrecen, ELTE, and Wroclaw accept MOI letters with straightforward documentation and low application hurdles.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <div className="flex items-center space-x-2 font-bold text-slate-900 text-sm">
                  <span>🇬🇧 United Kingdom</span>
                  <span className="text-[10px] bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded font-bold">Conditional</span>
                </div>
                <p className="text-slate-600">
                  Select universities (Coventry, Chester, Portsmouth) accept MOI or conduct an internal English interview. Russell Group institutions typically enforce strict IELTS.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <div className="flex items-center space-x-2 font-bold text-slate-900 text-sm">
                  <span>🇺🇸 USA & 🇨🇦 Canada</span>
                  <span className="text-[10px] bg-slate-200 text-slate-700 px-2 py-0.5 rounded font-bold">Institution Dependent</span>
                </div>
                <p className="text-slate-600">
                  Certain US universities waive TOEFL/IELTS if the degree institution was English-medium. Canada SDS visa stream requires IELTS 6.0 overall, though Non-SDS stream accepts MOI.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <div className="flex items-center space-x-2 font-bold text-slate-900 text-sm">
                  <span>🇮🇹 Italy & 🇫🇷 France</span>
                  <span className="text-[10px] bg-indigo-50 text-indigo-700 border border-indigo-200 px-2 py-0.5 rounded font-bold">Common for Masters</span>
                </div>
                <p className="text-slate-600">
                  Politecnico di Milano, Sapienza, and Paris-Saclay accept MOI certificates for English-taught international master programs.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <div className="flex items-center space-x-2 font-bold text-slate-900 text-sm">
                  <span>🇪🇸 Spain</span>
                  <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded font-bold">Widely Accepted</span>
                </div>
                <p className="text-slate-600">
                  Top universities like UC3M, Universitat de Barcelona, UPC, and IE University accept MOI letters for English-taught Master's degrees and postgraduate diplomas.
                </p>
              </div>

            </div>
          </div>

          {/* Copyable Official MOI Template */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm sm:text-base text-slate-900 flex items-center space-x-2">
                <GraduationCap className="w-4 h-4 text-indigo-600" />
                <span>Standard Registrar MOI Certificate Format</span>
              </h3>
              <button
                onClick={handleCopy}
                className="px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white transition flex items-center space-x-1.5 shadow-xs"
              >
                {copiedTemplate ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedTemplate ? 'Copied Template!' : 'Copy Template'}</span>
              </button>
            </div>
            <pre className="p-4 rounded-xl bg-slate-900 text-slate-200 text-xs font-mono whitespace-pre-wrap border border-slate-800 overflow-x-auto">
              {moiTemplateText}
            </pre>
          </div>

          {/* Important Visa vs Admission Note */}
          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start space-x-3 text-amber-900">
            <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-1 text-xs">
              <strong className="block text-sm text-amber-950 font-bold">Critical: University Admission vs Embassy Visa</strong>
              <p className="text-amber-800">
                While a university may grant you an admission offer based on your MOI letter, some national embassies (e.g., Australian High Commission, Canadian SDS stream) may still require a standardized test score for student visa approval. Always check the embassy guidelines in your home country!
              </p>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-xs transition"
          >
            Close Guide
          </button>
        </div>

      </div>
    </div>
  );
};
