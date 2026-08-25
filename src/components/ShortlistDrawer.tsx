import React, { useState } from 'react';
import { 
  X, 
  Bookmark, 
  Trash2, 
  ExternalLink, 
  Clock, 
  Calendar, 
  FileEdit, 
  CheckCircle2,
  ChevronRight,
  Download,
  GraduationCap
} from 'lucide-react';
import { ApplicationTrackerItem } from '../types';
import { calculateDaysLeft } from '../utils/currency';

interface ShortlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  shortlist: ApplicationTrackerItem[];
  onUpdateStatus: (universityId: string, newStatus: ApplicationTrackerItem['status']) => void;
  onUpdateNotes: (universityId: string, notes: string) => void;
  onRemoveItem: (universityId: string) => void;
  onClearShortlist: () => void;
}

export const ShortlistDrawer: React.FC<ShortlistDrawerProps> = ({
  isOpen,
  onClose,
  shortlist,
  onUpdateStatus,
  onUpdateNotes,
  onRemoveItem,
  onClearShortlist,
}) => {
  const [editingNotesId, setEditingNotesId] = useState<string | null>(null);
  const [tempNotes, setTempNotes] = useState<string>('');

  if (!isOpen) return null;

  const statuses: ApplicationTrackerItem['status'][] = [
    'Shortlisted',
    'Preparing Documents',
    'Applied',
    'Interview/Review',
    'Offer Received',
    'Visa Approved',
  ];

  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(shortlist, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `university_applications_tracker_${new Date().toISOString().slice(0,10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-955/60 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
      <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600">
              <Bookmark className="w-4 h-4 fill-amber-500" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
                Application Tracker & Shortlist
              </h2>
              <p className="text-[11px] text-slate-500 font-medium">{shortlist.length} universities saved</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {shortlist.length > 0 && (
              <button
                onClick={handleExport}
                className="px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 transition flex items-center space-x-1 shadow-xs"
                title="Export list as JSON"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Export</span>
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
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-3.5">
          {shortlist.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-14 h-14 rounded-xl bg-amber-50 flex items-center justify-center mx-auto text-amber-600">
                <Bookmark className="w-7 h-7" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">Your Shortlist is Empty</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Save universities to your tracker to monitor admission deadlines, prepare documents, and track application stages.
              </p>
            </div>
          ) : (
            shortlist.map((item) => {
              const deadlineInfo = calculateDaysLeft(item.deadline);
              const isEditing = editingNotesId === item.universityId;

              return (
                <div
                  key={item.universityId}
                  className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-sm text-slate-900">
                          {item.universityName}
                        </span>
                        <span className="text-xs text-slate-500">({item.country})</span>
                      </div>
                      <div className="flex items-center space-x-2 text-xs text-slate-500 mt-0.5">
                        <Clock className="w-3.5 h-3.5 text-indigo-600" />
                        <span>Deadline: {item.deadline}</span>
                        {deadlineInfo.label && (
                          <span className="text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded">
                            {deadlineInfo.label}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <a
                        href={item.admissionUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white flex items-center space-x-1 shadow-xs transition"
                      >
                        <span>Admission Link</span>
                        <ExternalLink className="w-3 h-3 text-indigo-200" />
                      </a>
                      <button
                        onClick={() => onRemoveItem(item.universityId)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 transition"
                        title="Remove from shortlist"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Status Stage Selector */}
                  <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-semibold text-slate-400 mr-1 uppercase">Stage:</span>
                    {statuses.map((st) => (
                      <button
                        key={st}
                        onClick={() => onUpdateStatus(item.universityId, st)}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition border ${
                          item.status === st
                            ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                            : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>

                  {/* Personal Notes */}
                  <div className="pt-1">
                    {isEditing ? (
                      <div className="flex items-center space-x-2">
                        <input
                          type="text"
                          value={tempNotes}
                          onChange={(e) => setTempNotes(e.target.value)}
                          placeholder="Add reminders (e.g., requested MOI certificate on Oct 5)..."
                          className="flex-1 px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-xs text-slate-900 focus:outline-hidden focus:ring-1 focus:ring-indigo-600 focus:border-indigo-600"
                        />
                        <button
                          onClick={() => {
                            onUpdateNotes(item.universityId, tempNotes);
                            setEditingNotesId(null);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition shadow-xs"
                        >
                          Save
                        </button>
                      </div>
                    ) : (
                      <div
                        onClick={() => {
                          setTempNotes(item.notes || '');
                          setEditingNotesId(item.universityId);
                        }}
                        className="text-xs text-slate-500 hover:text-slate-900 cursor-pointer flex items-center space-x-1.5 bg-slate-50 p-2 rounded-lg border border-dashed border-slate-300 transition"
                      >
                        <FileEdit className="w-3.5 h-3.5 text-slate-400" />
                        <span>{item.notes ? item.notes : 'Click to add personal notes or reminders...'}</span>
                      </div>
                    )}
                  </div>

                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {shortlist.length > 0 && (
          <div className="p-3.5 sm:p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between text-xs text-slate-500">
            <span>{shortlist.length} universities in tracker</span>
            <button
              onClick={onClearShortlist}
              className="text-rose-600 hover:underline font-semibold"
            >
              Clear All Shortlist
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
