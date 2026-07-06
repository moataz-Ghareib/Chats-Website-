'use client';

import dynamic from 'next/dynamic';
import { useRef, useState } from 'react';
import VideoPlayer from '@/modules/video-player/VideoPlayer';
import { useVideoStore } from '@/modules/video-player/store';
import CurriculumPanel from '@/modules/curriculum/CurriculumPanel';
import CommentsSection from '@/modules/discussions/CommentsSection';

// Lazy-loaded modals — zero JS cost on initial render
const PdfModal = dynamic(() => import('@/modules/modals/PdfModal'), { ssr: false });
const ExamModal = dynamic(() => import('@/modules/modals/ExamModal'), { ssr: false });
const LeaderboardModal = dynamic(() => import('@/modules/modals/LeaderboardModal'), { ssr: false });
const AskQuestionModal = dynamic(() => import('@/modules/modals/AskQuestionModal'), { ssr: false });

const THUMBNAIL =
  'https://images.pexels.com/photos/4050315/pexels-photo-4050315.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&dpr=1';

/* ─── Breadcrumb ─────────────────────────────────────────── */
function BreadcrumbNav() {
  return (
    <nav className="flex items-center gap-1.5 text-xs text-[#94A3B8] mb-4 flex-wrap" aria-label="Breadcrumb">
      <a href="/" className="hover:text-[#2DC572] transition-colors">Home</a>
      <ChevronRight />
      <a href="/courses" className="hover:text-[#2DC572] transition-colors">Courses</a>
      <ChevronRight />
      <span className="text-[#1E293B] font-medium">Course Details</span>
    </nav>
  );
}

function ChevronRight() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-3 h-3 flex-shrink-0">
      <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ─── Action Nav Icons (replaces social share) ───────────── */
interface ActionNavProps {
  onCurriculumClick: () => void;
  onCommentsClick: () => void;
  onAskClick: () => void;
  onLeaderboardClick: () => void;
}

function ActionNav({ onCurriculumClick, onCommentsClick, onAskClick, onLeaderboardClick }: ActionNavProps) {
  const actions = [
    {
      label: 'Curriculum',
      onClick: onCurriculumClick,
      icon: (
        /* Stack-of-lines / curriculum icon */
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
          <rect x="3" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
          <path d="M14 6.5h7M14 10.5h5M14 17.5h7M14 21.5h5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      ),
      color: 'hover:text-[#2563EB] hover:bg-[#EFF6FF] hover:border-[#2563EB]/30',
    },
    {
      label: 'Comments',
      onClick: onCommentsClick,
      icon: (
        /* Chat bubble with lines */
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 10h8M8 14h5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      ),
      color: 'hover:text-[#2DC572] hover:bg-[#E8F8F0] hover:border-[#2DC572]/30',
    },
    {
      label: 'Ask',
      onClick: onAskClick,
      icon: (
        /* Question mark circle */
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
          <circle cx="12" cy="12" r="9.25" stroke="currentColor" strokeWidth="1.75" />
          <path d="M9.5 9.5a2.75 2.75 0 0 1 5.25 1.1c0 1.65-2.5 2.4-2.5 2.4V14" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="17" r="0.75" fill="currentColor" />
        </svg>
      ),
      color: 'hover:text-[#F97316] hover:bg-[#FFF7ED] hover:border-[#F97316]/30',
    },
    {
      label: 'Leaderboard',
      onClick: onLeaderboardClick,
      icon: (
        /* Trophy / podium bars */
        <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
          <path d="M18 20V10M12 20V4M6 20v-6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 20h16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      ),
      color: 'hover:text-[#F59E0B] hover:bg-[#FFFBEB] hover:border-[#F59E0B]/30',
    },
  ];

  return (
    <div className="flex items-center gap-2 mt-4 flex-wrap">
      {actions.map((action) => (
        <button
          key={action.label}
          onClick={action.onClick}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#E2E8F0] text-[#475569] text-sm font-medium transition-all duration-150 active:scale-95 ${action.color}`}
        >
          {action.icon}
          {action.label}
        </button>
      ))}
    </div>
  );
}

/* ─── Course Materials meta grid ─────────────────────────── */
const COURSE_META = [
  { icon: 'clock', label: 'Duration', value: '3 weeks', highlight: false },
  { icon: 'book', label: 'Lessons', value: '8', highlight: false },
  { icon: 'users', label: 'Enrolled', value: '65 students', highlight: true },
  { icon: 'globe', label: 'Language', value: 'English', highlight: true },
];

function MetaIcon({ type }: { type: string }) {
  switch (type) {
    case 'clock':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-[#94A3B8]">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
          <polyline points="12 6 12 12 16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'book':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-[#94A3B8]">
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'users':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-[#94A3B8]">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-[#94A3B8]">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
          <line x1="2" y1="12" x2="22" y2="12" stroke="currentColor" strokeWidth="2" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
  }
}

interface CourseMaterialsProps {
  onPdfClick: () => void;
  onExamClick: () => void;
  onLeaderboardClick: () => void;
}

function CourseMaterials({ onPdfClick, onExamClick, onLeaderboardClick }: CourseMaterialsProps) {
  return (
    <section className="bg-white rounded-xl shadow-course p-6">
      <h2 className="text-lg font-semibold text-[#1E293B] mb-4">Course Materials</h2>

      {/* Instructor */}
      <div className="flex items-center gap-2 mb-4 pb-4 border-b border-[#F1F5F9]">
        <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-[#94A3B8]">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2" />
        </svg>
        <span className="text-sm text-[#475569]">Instructor:</span>
        <span className="text-sm font-semibold text-[#1E293B] ml-auto">Edward Norton</span>
      </div>

      {/* Meta grid */}
      <div className="grid grid-cols-2 gap-x-8 gap-y-3 mb-5">
        {COURSE_META.map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <MetaIcon type={item.icon} />
            <span className="text-sm text-[#475569]">{item.label}:</span>
            <span
              className={`text-sm font-semibold ml-auto ${
                item.highlight ? 'text-[#2DC572]' : 'text-[#1E293B]'
              }`}
            >
              {item.value}
            </span>
          </div>
        ))}
      </div>

      {/* CTA buttons */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={onPdfClick}
          className="flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg border border-[#E2E8F0] text-[#475569] hover:border-[#2DC572] hover:text-[#2DC572] hover:bg-[#E8F8F0] transition-all duration-150 active:scale-95"
        >
          <svg viewBox="0 0 24 24" fill="none" className="w-3.5 h-3.5">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <polyline points="14 2 14 8 20 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Materials
        </button>
        <button
          onClick={onExamClick}
          className="flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg border border-[#E2E8F0] text-[#475569] hover:border-[#F97316] hover:text-[#F97316] hover:bg-[#FFF7ED] transition-all duration-150 active:scale-95"
        >
          <svg viewBox="0 0 24 24" fill="none" className="w-3.5 h-3.5">
            <path d="M9 12l2 2 4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Take Exam
        </button>
        <button
          onClick={onLeaderboardClick}
          className="flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg border border-[#E2E8F0] text-[#475569] hover:border-[#F59E0B] hover:text-[#F59E0B] hover:bg-[#FFFBEB] transition-all duration-150 active:scale-95"
        >
          <svg viewBox="0 0 24 24" fill="none" className="w-3.5 h-3.5">
            <path d="M18 20V10M12 20V4M6 20v-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M4 20h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          Leaderboard
        </button>
      </div>
    </section>
  );
}

/* ─── Main page component ─────────────────────────────────── */
export default function CoursePage({ courseId: _courseId }: { courseId: string }) {
  const { isWide } = useVideoStore();

  // Modal state
  const [pdfOpen, setPdfOpen] = useState(false);
  const [examOpen, setExamOpen] = useState(false);
  const [leaderboardOpen, setLeaderboardOpen] = useState(false);
  const [askOpen, setAskOpen] = useState(false);

  // Scroll-to refs for action nav
  const curriculumRef = useRef<HTMLDivElement>(null);
  const commentsRef = useRef<HTMLDivElement>(null);

  const scrollTo = (ref: React.RefObject<HTMLDivElement>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* ── Top header ── */}
      <header className="bg-white border-b border-[#E2E8F0] sticky top-0 z-30 shadow-sm">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 32 32" fill="none" className="w-8 h-8 flex-shrink-0">
              <rect width="32" height="32" rx="8" fill="#2DC572" />
              <path d="M8 16l5 5 11-11" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="font-bold text-[#1E293B] text-lg hidden sm:block">EduLearn</span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm text-[#475569]">
            <a href="#" className="hover:text-[#2DC572] transition-colors font-medium">Courses</a>
            <a href="#" className="hover:text-[#2DC572] transition-colors">Community</a>
            <a href="#" className="hover:text-[#2DC572] transition-colors">Instructors</a>
          </nav>

          <div className="flex items-center gap-2">
            <button className="text-sm font-medium text-[#475569] hover:text-[#1E293B] px-3 py-1.5 transition-colors hidden sm:block">
              Sign In
            </button>
            <button className="text-sm font-medium text-white bg-[#2DC572] hover:bg-[#25A562] px-4 py-1.5 rounded-lg transition-colors">
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* ── Main content ── */}
      <main className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <BreadcrumbNav />

        <h1 className="text-2xl sm:text-3xl font-bold text-[#1E293B] leading-tight mb-5">
          Starting SEO as your Home Based Business
        </h1>

        {/* Two-column layout */}
        <div className="flex flex-col lg:flex-row gap-6">

          {/* ── Left column ── */}
          <div
            className={`flex-1 min-w-0 transition-all duration-500 ${
              isWide ? 'lg:flex-[1.7]' : 'lg:flex-[1]'
            }`}
          >
            {/*
              Mobile: sticky below header (z-20).
              Desktop: static — the Wide/Compact toggle shifts layout via flex.
            */}
            <div className="sticky top-14 z-20 lg:static lg:top-auto lg:z-auto -mx-4 sm:-mx-6 lg:mx-0 mb-2">
              <div className="px-4 sm:px-6 lg:px-0">
                <VideoPlayer thumbnailUrl={THUMBNAIL} />
              </div>
            </div>

            {/* Action navigation bar (replaces social share) */}
            <ActionNav
              onCurriculumClick={() => scrollTo(curriculumRef)}
              onCommentsClick={() => scrollTo(commentsRef)}
              onAskClick={() => setAskOpen(true)}
              onLeaderboardClick={() => setLeaderboardOpen(true)}
            />

            {/* Course Materials */}
            <div className="mt-6">
              <CourseMaterials
                onPdfClick={() => setPdfOpen(true)}
                onExamClick={() => setExamOpen(true)}
                onLeaderboardClick={() => setLeaderboardOpen(true)}
              />
            </div>

            {/* Mobile-only curriculum */}
            <div className="mt-6 lg:hidden" ref={curriculumRef}>
              <CurriculumPanel />
            </div>

            {/* Comments */}
            <div className="mt-6" ref={commentsRef}>
              <CommentsSection />
            </div>
          </div>

          {/* ── Right sidebar — desktop only ── */}
          <aside
            className={`hidden lg:block flex-shrink-0 transition-all duration-500 ${
              isWide ? 'lg:w-64' : 'lg:w-80'
            }`}
            ref={curriculumRef}
          >
            <div className="sticky top-[88px]">
              <CurriculumPanel />
            </div>
          </aside>
        </div>
      </main>

      {/* ── Lazy-loaded modals ── */}
      <PdfModal isOpen={pdfOpen} onClose={() => setPdfOpen(false)} />
      <ExamModal isOpen={examOpen} onClose={() => setExamOpen(false)} />
      <LeaderboardModal isOpen={leaderboardOpen} onClose={() => setLeaderboardOpen(false)} />
      <AskQuestionModal isOpen={askOpen} onClose={() => setAskOpen(false)} />

      {/* ── Floating bottom bar ── */}
      <div className="fixed bottom-0 inset-x-0 bg-white/90 backdrop-blur-md border-t border-[#E2E8F0] px-4 sm:px-6 py-3 flex items-center justify-between z-20">
        <p className="text-sm font-semibold text-[#1E293B]">So, what do you think?</p>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setAskOpen(true)}
            className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 bg-[#E8F8F0] text-[#2DC572] rounded-lg hover:bg-[#2DC572] hover:text-white transition-all duration-150"
          >
            Ask a question
          </button>
          <button
            onClick={() => setLeaderboardOpen(true)}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#F1F5F9] transition-colors"
            aria-label="Dismiss"
          >
            <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-[#94A3B8]">
              <path d="M18 6 6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
