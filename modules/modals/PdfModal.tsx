'use client';

import { useEffect } from 'react';
import { useCurriculumStore } from '@/modules/curriculum/store';

interface PdfModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  /** Lesson ID to mark complete on open (user viewed the material) */
  lessonId?: string;
}

const FILES = [
  { name: 'Exercise_Week1.pdf', size: '1.2 MB' },
  { name: 'Exercise_Week2.pdf', size: '890 KB' },
  { name: 'Reference_Guide.pdf', size: '3.4 MB' },
  { name: 'Cheatsheet.pdf', size: '420 KB' },
];

export default function PdfModal({
  isOpen,
  onClose,
  title = 'Course Exercise / Reference Files',
  lessonId = 'l4',
}: PdfModalProps) {
  const { toggleComplete, weeks } = useCurriculumStore();

  // Mark as complete the first time the user opens this modal
  useEffect(() => {
    if (!isOpen) return;
    const lesson = weeks.flatMap((w) => w.lessons).find((l) => l.id === lessonId);
    if (lesson && !lesson.isCompleted) {
      toggleComplete(lessonId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[80vh] flex flex-col overflow-hidden">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#F1F5F9]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#E8F8F0] flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-[#2DC572]">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <polyline points="14 2 14 8 20 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="16" y1="13" x2="8" y2="13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <line x1="16" y1="17" x2="8" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <h2 className="font-semibold text-[#1E293B] text-sm">{title}</h2>
              <p className="text-xs text-[#94A3B8]">{FILES.length} files available</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#F1F5F9] transition-colors"
            aria-label="Close"
          >
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-[#94A3B8]">
              <path d="M18 6 6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* File list */}
        <div className="flex-1 overflow-auto p-4 space-y-2">
          {FILES.map((file) => (
            <div
              key={file.name}
              className="group flex items-center justify-between p-4 rounded-xl border border-[#E2E8F0] hover:border-[#2DC572] hover:bg-[#E8F8F0] transition-all duration-200 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#FFF7ED] flex items-center justify-center flex-shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-[#F97316]">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <polyline points="14 2 14 8 20 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-[#1E293B] group-hover:text-[#2DC572] transition-colors">
                    {file.name}
                  </p>
                  <p className="text-xs text-[#94A3B8]">{file.size}</p>
                </div>
              </div>
              <div className="w-8 h-8 rounded-full flex items-center justify-center bg-white border border-[#E2E8F0] group-hover:border-[#2DC572] group-hover:bg-[#2DC572] transition-all duration-200">
                <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-[#94A3B8] group-hover:text-white transition-colors">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <polyline points="7 10 12 15 17 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <line x1="12" y1="15" x2="12" y2="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
