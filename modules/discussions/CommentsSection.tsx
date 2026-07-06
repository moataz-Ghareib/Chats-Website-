'use client';

import { useRef, useState, useCallback } from 'react';
import { useDiscussionStore } from './store';
import EmojiKeyboard from './EmojiKeyboard';

export default function CommentsSection() {
  const { comments, addComment } = useDiscussionStore();
  const [commentText, setCommentText] = useState('');
  const [showKeyboard, setShowKeyboard] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const trimmed = commentText.trim();
      if (!trimmed) return;
      addComment(trimmed);
      setCommentText('');
      setShowKeyboard(false);
    },
    [commentText, addComment]
  );

  return (
    <section className="bg-white rounded-xl shadow-course p-6">
      <h2 className="text-xl font-semibold text-[#1E293B] mb-6">Comments</h2>

      {/* Comment list */}
      <div className="space-y-6 mb-8">
        {comments.map((comment) => (
          <div key={comment.id} className="flex gap-3">
            <div className="flex-shrink-0 w-10 h-10 rounded-full overflow-hidden bg-[#E2E8F0]">
              <img
                src={comment.avatarUrl}
                alt={comment.author}
                className="w-full h-full object-cover"
                width={40}
                height={40}
                loading="lazy"
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <p className="text-sm font-semibold text-[#1E293B]">{comment.author}</p>
                <span className="text-xs text-[#94A3B8]">{comment.date}</span>
              </div>
              <p className="text-sm text-[#475569] leading-relaxed">{comment.body}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Write a comment */}
      <form onSubmit={handleSubmit} className="space-y-3">
        {/* Quick phrase keyboard toggle */}
        <div className="flex items-center gap-2 mb-1">
          <button
            type="button"
            onClick={() => setShowKeyboard((v) => !v)}
            className="flex items-center gap-1.5 text-xs font-medium text-[#94A3B8] hover:text-[#2DC572] transition-colors"
          >
            <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
              <rect x="2" y="6" width="20" height="12" rx="2" stroke="currentColor" strokeWidth="2" />
              <path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M6 14h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            Quick phrases
          </button>
        </div>

        {showKeyboard && (
          <EmojiKeyboard
            textareaRef={textareaRef}
            value={commentText}
            onChange={setCommentText}
          />
        )}

        <div className="relative border border-[#E2E8F0] rounded-xl overflow-hidden focus-within:border-[#2DC572] focus-within:ring-2 focus-within:ring-[#2DC572]/20 transition-all duration-200">
          <textarea
            ref={textareaRef}
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Write a comment..."
            rows={4}
            className="w-full px-4 py-3 text-sm text-[#1E293B] placeholder:text-[#94A3B8] resize-none focus:outline-none bg-white"
          />
        </div>

        <button
          type="submit"
          disabled={!commentText.trim()}
          className="flex items-center gap-2 px-6 py-2.5 bg-[#2DC572] text-white text-sm font-semibold rounded-lg hover:bg-[#25A562] active:bg-[#1E8A52] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-sm"
        >
          Submit Review
          <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
            <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </form>
    </section>
  );
}
