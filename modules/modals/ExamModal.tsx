'use client';

import { useState } from 'react';
import { useCurriculumStore } from '@/modules/curriculum/store';

interface ExamModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** Lesson ID to mark complete on submit */
  lessonId?: string;
}

const QUESTIONS = [
  {
    id: 'q1',
    question: 'Among the following states of India, which one has the oldest rock formations in the country?',
    options: ['Assam', 'Bihar', 'Karnataka', 'Uttar Pradesh'],
    correct: 1,
  },
];

export default function ExamModal({ isOpen, onClose, lessonId = 'l3' }: ExamModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const { toggleComplete, examAnswers, setExamAnswer } = useCurriculumStore();

  const score = QUESTIONS.filter((q) => examAnswers[q.id] === q.correct).length;
  const passed = score >= Math.ceil(QUESTIONS.length / 2);

  const handleSubmit = () => {
    setSubmitted(true);
    // Mark lesson complete in curriculum store when exam is submitted
    toggleComplete(lessonId);
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  if (!isOpen) return null;

  // Let's assume we are on question index 0 for the pagination design
  const currentQIndex = 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={handleClose} />
      
      <div className="relative bg-[#3B82F6] rounded-3xl shadow-2xl w-full max-w-sm flex flex-col overflow-hidden">
        
        {/* Top Blue Header Section */}
        <div className="px-6 pt-6 pb-20 relative">
          {/* Top Bar: Back & Timer */}
          <div className="flex items-center justify-between mb-8">
            <button onClick={handleClose} className="text-white hover:opacity-80 transition-opacity">
              <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
                <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div className="bg-[#EAB308] text-white text-sm font-bold px-4 py-1.5 rounded-full flex items-center gap-2 shadow-sm">
              <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
                <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              09:32
            </div>
            <div className="w-6"></div> {/* Spacer for centering */}
          </div>

          {/* Pagination Dots */}
          <div className="flex items-center justify-center gap-2 sm:gap-3">
            {[1, 2, 3, 4, 5].map((num, i) => {
              const isActive = i === currentQIndex;
              return (
                <div
                  key={num}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                    isActive
                      ? 'bg-white text-[#3B82F6] shadow-sm'
                      : 'bg-transparent text-white border-2 border-white/40'
                  }`}
                >
                  {num}
                </div>
              );
            })}
          </div>
        </div>

        {/* White Card Section with Question & Options */}
        <div className="bg-white rounded-t-3xl rounded-b-3xl -mt-12 p-6 pb-8 mx-1 mb-1">
          {submitted ? (
            /* Result screen */
            <div className="text-center py-8">
              <div
                className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${
                  passed ? 'bg-[#E8F8F0]' : 'bg-red-50'
                }`}
              >
                {passed ? (
                  <svg viewBox="0 0 24 24" fill="none" className="w-10 h-10 text-[#2DC572]">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" className="w-10 h-10 text-red-500">
                    <path d="M15 9l-6 6M9 9l6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                )}
              </div>
              <h3 className="text-3xl font-bold text-[#1E293B] mb-1">
                {score}/{QUESTIONS.length}
              </h3>
              <p className={`text-sm font-medium mb-1 ${passed ? 'text-[#2DC572]' : 'text-red-500'}`}>
                {passed ? 'Passed!' : 'Keep trying!'}
              </p>
              <button
                onClick={handleClose}
                className="mt-6 px-8 py-2.5 bg-[#3B82F6] text-white text-sm font-semibold rounded-xl hover:bg-blue-600 transition-colors shadow-sm"
              >
                Close
              </button>
            </div>
          ) : (
            /* Question Content */
            <div>
              <h3 className="font-bold text-[#1E293B] text-[15px] leading-relaxed mb-6">
                1. {QUESTIONS[0].question}
              </h3>
              
              <div className="space-y-3">
                {QUESTIONS[0].options.map((opt, i) => {
                  const isSelected = examAnswers[QUESTIONS[0].id] === i;
                  return (
                    <label
                      key={i}
                      className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                        isSelected
                          ? 'border-[#3B82F6] bg-[#3B82F6] shadow-md shadow-blue-500/20'
                          : 'border-[#E2E8F0] bg-white hover:border-[#CBD5E1]'
                      }`}
                    >
                      <input
                        type="radio"
                        name={QUESTIONS[0].id}
                        value={i}
                        checked={isSelected}
                        onChange={() => setExamAnswer(QUESTIONS[0].id, i)}
                        className="sr-only"
                      />
                      {/* Checkbox indicator */}
                      <div
                        className={`w-5 h-5 rounded flex items-center justify-center flex-shrink-0 transition-colors ${
                          isSelected ? 'bg-white text-[#3B82F6]' : 'border-2 border-[#CBD5E1] bg-white'
                        }`}
                      >
                        {isSelected && (
                          <svg viewBox="0 0 24 24" fill="none" className="w-3.5 h-3.5">
                            <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </div>
                      <span className={`text-sm font-semibold ${isSelected ? 'text-white' : 'text-[#64748B]'}`}>
                        {opt}
                      </span>
                    </label>
                  );
                })}
              </div>

              {/* Next/Submit Button */}
              <button
                onClick={handleSubmit}
                className="w-full mt-8 py-3.5 bg-gray-50 border-2 border-gray-100 text-gray-400 font-bold rounded-xl hover:bg-gray-100 hover:text-gray-600 transition-colors"
              >
                Submit Exam
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
