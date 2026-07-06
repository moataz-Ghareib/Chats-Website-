'use client';

import dynamic from 'next/dynamic';
import { useRef, useState } from 'react';
import VideoPlayer from '@/modules/video-player/VideoPlayer';
import { useVideoStore } from '@/modules/video-player/store';
import CurriculumPanel from '@/modules/curriculum/CurriculumPanel';
import CommentsSection from '@/modules/discussions/CommentsSection';
import { ActionNav } from '@/components/ui/ActionNav';
import { CourseMaterials } from '@/components/ui/CourseMaterials';

// True Lazy Loading: Zero JS cost until condition is met
const PdfModal = dynamic(() => import('@/modules/modals/PdfModal'), { ssr: false });
const ExamModal = dynamic(() => import('@/modules/modals/ExamModal'), { ssr: false });
const LeaderboardModal = dynamic(() => import('@/modules/modals/LeaderboardModal'), { ssr: false });
const AskQuestionModal = dynamic(() => import('@/modules/modals/AskQuestionModal'), { ssr: false });

const THUMBNAIL =
  'https://images.pexels.com/photos/4050315/pexels-photo-4050315.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&dpr=1';

export default function CourseLayoutClient({ courseId }: { courseId: string }) {
  const { isWide } = useVideoStore();

  const [activeModal, setActiveModal] = useState<'pdf' | 'exam' | 'leaderboard' | 'ask' | null>(null);

  const curriculumRef = useRef<HTMLDivElement>(null);
  const commentsRef = useRef<HTMLDivElement>(null);

  const scrollTo = (ref: React.RefObject<HTMLDivElement>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const closeModal = () => setActiveModal(null);

  return (
    <>
      <div className="flex flex-col lg:flex-row gap-6 mt-5">
        <div
          className={`flex-1 min-w-0 transition-all duration-500 order-1 ${
            isWide ? 'lg:flex-[1.7]' : 'lg:flex-[1]'
          }`}
        >
          <div className="sticky top-0 z-20 lg:static lg:top-auto lg:z-auto -mx-4 sm:-mx-6 lg:mx-0 mb-2">
            <div className="px-4 sm:px-6 lg:px-0">
              <VideoPlayer thumbnailUrl={THUMBNAIL} />
            </div>
          </div>

          <ActionNav
            onCurriculumClick={() => scrollTo(curriculumRef)}
            onCommentsClick={() => scrollTo(commentsRef)}
            onAskClick={() => setActiveModal('ask')}
            onLeaderboardClick={() => setActiveModal('leaderboard')}
          />

          <div className="mt-6">
            <CourseMaterials />
          </div>

          <div className="mt-6" ref={commentsRef}>
            <CommentsSection />
          </div>
        </div>

        {/* 
          Single CurriculumPanel for both mobile and desktop. 
          CSS order controls the visual position, and ref works perfectly.
        */}
        <aside
          ref={curriculumRef}
          className={`order-2 flex-shrink-0 transition-all duration-500 w-full mt-6 lg:mt-0 ${
            isWide ? 'lg:w-64' : 'lg:w-80'
          }`}
        >
          <div className="sticky top-[88px]">
            <CurriculumPanel
              onOpenPdf={() => setActiveModal('pdf')}
              onOpenExam={() => setActiveModal('exam')}
            />
          </div>
        </aside>
      </div>

      {/* Conditional rendering for modals ensuring true lazy loading */}
      {activeModal === 'pdf' && <PdfModal isOpen={true} onClose={closeModal} />}
      {activeModal === 'exam' && <ExamModal isOpen={true} onClose={closeModal} />}
      {activeModal === 'leaderboard' && <LeaderboardModal isOpen={true} onClose={closeModal} />}
      {activeModal === 'ask' && <AskQuestionModal isOpen={true} onClose={closeModal} />}

    </>
  );
}
