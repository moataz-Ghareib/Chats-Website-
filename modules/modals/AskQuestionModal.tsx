'use client';

import { useRef, useCallback } from 'react';
import { useDiscussionStore } from '@/modules/discussions/store';

interface AskQuestionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TAGS = ['SEO', 'Basics', 'Technical', 'Content', 'Tools', 'Strategy'];

export default function AskQuestionModal({ isOpen, onClose }: AskQuestionModalProps) {
  const { draftQuestion, setDraftQuestion, addComment } = useDiscussionStore();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleClose = useCallback(() => {
    // Draft is already in Zustand — just close. Text survives.
    onClose();
  }, [onClose]);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const trimmed = draftQuestion.trim();
      if (!trimmed) return;
      addComment(trimmed);
      setDraftQuestion(''); // Clear draft after successful submit
      onClose();
    },
    [draftQuestion, addComment, setDraftQuestion, onClose]
  );

  const appendTag = useCallback(
    (tag: string) => {
      const el = textareaRef.current;
      const text = `#${tag} `;
      if (!el) {
        setDraftQuestion(draftQuestion + text);
        return;
      }
      const start = el.selectionStart ?? draftQuestion.length;
      const end = el.selectionEnd ?? draftQuestion.length;
      const next = draftQuestion.slice(0, start) + text + draftQuestion.slice(end);
      setDraftQuestion(next);
      requestAnimationFrame(() => {
        el.focus();
        el.setSelectionRange(start + text.length, start + text.length);
      });
    },
    [draftQuestion, setDraftQuestion]
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#F1F5F9]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#E8F8F0] flex items-center justify-center">
              {/* Question-mark icon */}
              <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-[#2DC572]">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                <path
                  d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="12" cy="17" r="0.5" fill="currentColor" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </div>
            <div>
              <h2 className="font-semibold text-[#1E293B] text-sm">Ask a Question</h2>
              {draftQuestion && (
                <p className="text-xs text-[#94A3B8]">Draft saved automatically</p>
              )}
            </div>
          </div>
          <button
            onClick={handleClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#F1F5F9] transition-colors"
            aria-label="Close"
          >
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-[#94A3B8]">
              <path d="M18 6 6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Topic tags — click to insert at cursor */}
          <div>
            <p className="text-xs font-medium text-[#94A3B8] mb-2 uppercase tracking-wider">Quick tags</p>
            <div className="flex flex-wrap gap-1.5">
              {TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => appendTag(tag)}
                  className="text-xs font-medium px-2.5 py-1 rounded-full bg-[#F1F5F9] text-[#475569] hover:bg-[#E8F8F0] hover:text-[#2DC572] border border-transparent hover:border-[#2DC572]/30 transition-all duration-150 active:scale-95"
                >
                  #{tag}
                </button>
              ))}
            </div>
          </div>

          {/* Textarea — connected to Zustand draft */}
          <div className="relative border border-[#E2E8F0] rounded-xl overflow-hidden focus-within:border-[#2DC572] focus-within:ring-2 focus-within:ring-[#2DC572]/20 transition-all duration-200">
            <textarea
              ref={textareaRef}
              value={draftQuestion}
              onChange={(e) => setDraftQuestion(e.target.value)}
              placeholder="Describe your question clearly... Your draft is auto-saved."
              rows={5}
              className="w-full px-4 py-3 text-sm text-[#1E293B] placeholder:text-[#94A3B8] resize-none focus:outline-none bg-white"
            />
            {/* Character counter */}
            <div className="px-4 py-2 bg-[#F8FAFC] border-t border-[#F1F5F9] flex justify-end">
              <span className={`text-xs ${draftQuestion.length > 500 ? 'text-red-500' : 'text-[#94A3B8]'}`}>
                {draftQuestion.length} / 500
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 py-2.5 text-sm font-medium text-[#475569] border border-[#E2E8F0] rounded-xl hover:bg-[#F8FAFC] transition-colors"
            >
              Save Draft
            </button>
            <button
              type="submit"
              disabled={!draftQuestion.trim() || draftQuestion.length > 500}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-[#2DC572] text-white text-sm font-semibold rounded-xl hover:bg-[#25A562] disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
            >
              Post Question
              <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
