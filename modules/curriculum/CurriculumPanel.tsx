'use client';

import { useEffect, useRef, useCallback, useState } from 'react';
import { useCurriculumStore } from './store';

/* ─── Icon helpers ─────────────────────────────────────── */
function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-[#CBD5E1] flex-shrink-0">
      <rect x="3" y="11" width="18" height="11" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function FileIcon({ type }: { type: string }) {
  if (type === 'exam') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 flex-shrink-0">
        <circle cx="12" cy="12" r="9" stroke="#E2E8F0" strokeWidth="2" />
        <path d="M9 12l2 2 4-4" stroke="#2DC572" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (type === 'code') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-[#475569] flex-shrink-0">
        <polyline points="16 18 22 12 16 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="8 6 2 12 8 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-[#475569] flex-shrink-0">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="14 2 14 8 20 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 flex-shrink-0">
      <circle cx="12" cy="12" r="10" fill="#2DC572" />
      <path d="M8 12.5l2.5 2.5 5.5-5.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ─── Progress bar with "You" marker ───────────────────── */
function ProgressBar({ progress }: { progress: number }) {
  const clampedProgress = Math.max(0, Math.min(100, progress));

  return (
    <div className="mt-1 mb-1">
      {/* "You" label + avatar track */}
      <div className="relative h-10 mb-1">
        {/* The label sits at the current progress position */}
        <div
          className="absolute top-0 flex flex-col items-center transition-all duration-300"
          style={{ left: `clamp(0%, ${clampedProgress}%, calc(100% - 24px))` }}
        >
          <span className="text-[10px] font-bold text-[#2DC572] whitespace-nowrap mb-1">You</span>
          <div className="w-6 h-6 rounded-full border-2 border-[#2DC572] overflow-hidden bg-white shadow-sm">
            <img
              src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=48&h=48&dpr=1"
              alt="Your avatar"
              className="w-full h-full object-cover"
              width={24}
              height={24}
            />
          </div>
        </div>
      </div>

      {/* Bar */}
      <div className="relative h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
        <div
          className="absolute inset-y-0 left-0 bg-[#2DC572] rounded-full transition-all duration-300"
          style={{ width: `${clampedProgress}%` }}
        />
      </div>

      <p className="text-[11px] text-[#94A3B8] mt-1.5">{clampedProgress}% complete</p>
    </div>
  );
}

/* ─── Main panel ────────────────────────────────────────── */
interface CurriculumPanelProps {
  onOpenPdf?: () => void;
  onOpenExam?: () => void;
}

export default function CurriculumPanel({ onOpenPdf, onOpenExam }: CurriculumPanelProps) {
  const { weeks, activeLesson, setActiveLesson } = useCurriculumStore();
  const [progress, setProgress] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);

  // Animate progress bar to 89% only when it enters the viewport (scrolls into view)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setProgress(89);
          observer.disconnect(); // Animate only once
        }
      },
      { threshold: 0.2 } // Trigger when 20% of the panel is visible
    );

    if (panelRef.current) {
      observer.observe(panelRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={panelRef} className="bg-white rounded-xl shadow-course overflow-hidden">
      {/* Header with progress */}
      <div className="px-5 pt-5 pb-4 border-b border-[#F1F5F9]">
        <h3 className="font-semibold text-[#1E293B] text-sm mb-4">Topics for This Course</h3>
        <ProgressBar progress={progress} />
      </div>

      {/* Accordion weeks */}
      <div className="divide-y divide-[#F1F5F9]">
        {weeks.map((week) => (
          <WeekSection
            key={week.id}
            week={week}
            activeLesson={activeLesson}
            setActiveLesson={setActiveLesson}
            onOpenPdf={onOpenPdf}
            onOpenExam={onOpenExam}
          />
        ))}
      </div>
    </div>
  );
}

/* ─── Individual week section ───────────────────────────── */
function WeekSection({
  week,
  activeLesson,
  setActiveLesson,
  onOpenPdf,
  onOpenExam,
}: {
  week: import('./store').Week;
  activeLesson: string | null;
  setActiveLesson: (id: string) => void;
  onOpenPdf?: () => void;
  onOpenExam?: () => void;
}) {
  const hasActive = week.lessons.some((l) => l.id === activeLesson);

  return (
    <details open={hasActive} className="group/week">
      <summary className="flex items-start justify-between gap-2 px-5 py-4 cursor-pointer select-none list-none hover:bg-[#F8FAFC] transition-colors duration-150">
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-[#1E293B] text-sm">{week.title}</p>
          <p className="text-xs text-[#94A3B8] mt-0.5 leading-relaxed">{week.subtitle}</p>
        </div>
        <div className="text-[#94A3B8] flex-shrink-0 mt-0.5">
          <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 hidden group-open/week:block">
            <path d="M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 block group-open/week:hidden">
            <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      </summary>

      <div className="pb-2">
        {week.lessons.map((lesson) => {
          const isActive = lesson.id === activeLesson;
          return (
            <button
              key={lesson.id}
              onClick={() => {
                if (lesson.isLocked) return;
                setActiveLesson(lesson.id);
                if (lesson.type === 'pdf' && onOpenPdf) onOpenPdf();
                if (lesson.type === 'exam' && onOpenExam) onOpenExam();
              }}
              disabled={lesson.isLocked}
              className={`w-full flex items-start gap-3 px-5 py-2.5 text-left transition-colors duration-100 ${
                isActive
                  ? 'bg-[#E8F8F0]'
                  : lesson.isLocked
                  ? 'opacity-55 cursor-not-allowed'
                  : 'hover:bg-[#F8FAFC] cursor-pointer'
              }`}
            >
              <div className="mt-0.5">
                {lesson.isCompleted ? <CheckIcon /> : <FileIcon type={lesson.type} />}
              </div>

              <div className="flex-1 min-w-0">
                <p
                  className={`text-xs font-medium leading-relaxed ${
                    isActive ? 'text-[#2DC572]' : 'text-[#1E293B]'
                  }`}
                >
                  {lesson.title}
                </p>

                {/* Duration / questions badges */}
                {(lesson.questions !== undefined || lesson.duration) && (
                  <div className="flex items-center gap-2 mt-0.5">
                    {lesson.questions !== undefined && (
                      <span className="text-[10px] font-bold text-[#F97316] uppercase tracking-wide">
                        {lesson.questions} QUESTION{lesson.questions !== 1 ? 'S' : ''}
                      </span>
                    )}
                    {lesson.duration && (
                      <span className="text-[10px] font-bold text-[#F97316] uppercase tracking-wide">
                        {lesson.duration}
                      </span>
                    )}
                  </div>
                )}
              </div>

              {lesson.isLocked && <LockIcon />}
            </button>
          );
        })}
      </div>
    </details>
  );
}
